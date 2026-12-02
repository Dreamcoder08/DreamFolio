import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { getProjectCaseStudy } from "../../src/lib/project-case-studies.ts";
import {
  SHARED_ART_PROJECT_IDS,
  getProjectSlug,
} from "../../src/lib/project-presentation.ts";

const CHIRA_REPO = "https://github.com/Dreamcoder08/chira-os";

const projects = JSON.parse(
  readFileSync("src/data/projects.json", "utf8"),
) as Array<Record<string, unknown>>;
const chira = projects.find((project) => project.id === "chira-os");

test("CHIRA OS is a curated showcase whose media all exist under public/", () => {
  assert.ok(chira, "projects.json must contain the chira-os entry");
  assert.equal(chira.title, "CHIRA OS");
  assert.equal(getProjectSlug(chira.title as string), "chira-os");
  assert.equal(chira.githubUrl, CHIRA_REPO);
  assert.equal(SHARED_ART_PROJECT_IDS.has("chira-os"), true);

  const gallery = chira.galleryImages as Array<{ src: string }>;
  const media = [
    chira.coverImage,
    chira.previewVideo,
    chira.showcaseVideo,
    chira.videoPoster,
    ...gallery.map((image) => image.src),
  ] as string[];
  assert.equal(gallery.length, 4);
  for (const src of media) {
    assert.ok(existsSync(`public${src}`), `missing public${src}`);
  }
});

test("CHIRA OS keeps the non-diagnosis disclaimer, synthetic demo notice and proof entry", () => {
  assert.ok(chira);
  const caseStudy = getProjectCaseStudy("chira-os");
  assert.ok(caseStudy, "a chira-os case study must exist");
  assert.ok(caseStudy.metrics.length >= 3);

  const proof = JSON.parse(readFileSync("src/data/project-proof.json", "utf8"))
    .projects["chira-os"];
  assert.ok(proof, "a chira-os proof entry must exist");
  assert.equal(proof.repo, "Dreamcoder08/chira-os");

  assert.match(String(chira.summary), /sin diagn[oó]stico autom[aá]tico/i);
  assert.match(String(chira.videoCaption), /sint[eé]tico/i);
});
