import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { getProjectCaseStudy } from "../../src/lib/project-case-studies.ts";
import {
  SHARED_ART_PROJECT_IDS,
  getProjectSlug,
} from "../../src/lib/project-presentation.ts";

const WORKBENCH_REPO = "https://github.com/Dreamcoder08/Dreamcoder-Workbench";

const projects = JSON.parse(
  readFileSync("src/data/projects.json", "utf8"),
) as Array<Record<string, unknown>>;
const workbench = projects.find(
  (project) => project.id === "dreamcoder-workbench",
);

test("Dreamcoder Workbench is a curated showcase whose media all exist under public/", () => {
  assert.ok(workbench, "projects.json must contain dreamcoder-workbench");
  assert.equal(workbench.title, "Dreamcoder Workbench");
  assert.equal(
    getProjectSlug(workbench.title as string),
    "dreamcoder-workbench",
  );
  assert.equal(workbench.githubUrl, WORKBENCH_REPO);
  assert.equal(SHARED_ART_PROJECT_IDS.has("dreamcoder-workbench"), true);

  const gallery = workbench.galleryImages as Array<{ src: string }>;
  const media = [
    workbench.coverImage,
    workbench.previewVideo,
    workbench.showcaseVideo,
    workbench.videoPoster,
    ...gallery.map((image) => image.src),
  ] as string[];
  assert.equal(gallery.length, 4);
  for (const src of media) {
    assert.ok(existsSync(`public${src}`), `missing public${src}`);
  }
});

test("Dreamcoder Workbench has an evidence-backed case study and proof entry", () => {
  const caseStudy = getProjectCaseStudy("dreamcoder-workbench");
  assert.ok(caseStudy, "a dreamcoder-workbench case study must exist");
  assert.ok(caseStudy.metrics.length >= 4);

  const proof = JSON.parse(readFileSync("src/data/project-proof.json", "utf8"))
    .projects["dreamcoder-workbench"];
  assert.ok(proof, "a dreamcoder-workbench proof entry must exist");
  assert.equal(proof.repo, "Dreamcoder08/Dreamcoder-Workbench");
});
