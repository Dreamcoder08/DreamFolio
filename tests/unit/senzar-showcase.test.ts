import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { getProjectCaseStudy } from "../../src/lib/project-case-studies.ts";
import { getProjectSlug } from "../../src/lib/project-presentation.ts";

const SENZAR_REPO = "https://github.com/arkelythex/senzar";

const projects = JSON.parse(
  readFileSync("src/data/projects.json", "utf8"),
) as Array<Record<string, unknown>>;
const senzar = projects.find((project) => project.id === "senzar");

test("Senzar is a curated project whose media all exist under public/", () => {
  assert.ok(senzar, "projects.json must contain the senzar entry");
  assert.equal(senzar.title, "Senzar");
  assert.equal(getProjectSlug(senzar.title as string), "senzar");
  assert.equal(senzar.githubUrl, SENZAR_REPO);
  const gallery = senzar.galleryImages as Array<{ src: string }>;
  const media = [
    senzar.coverImage,
    senzar.previewVideo,
    senzar.showcaseVideo,
    senzar.videoPoster,
    ...gallery.map((image) => image.src),
  ] as string[];
  assert.equal(gallery.length, 4);
  for (const src of media) {
    assert.ok(existsSync(`public${src}`), `missing public${src}`);
  }
});

test("Senzar has a case study, proof entry, and no retired EdgeTraz or AgroTrace names in published data", () => {
  assert.ok(senzar);
  const caseStudy = getProjectCaseStudy("senzar");
  assert.ok(caseStudy, "a senzar case study must exist");
  const proof = JSON.parse(readFileSync("src/data/project-proof.json", "utf8"))
    .projects.senzar;
  assert.ok(proof, "a senzar proof entry must exist");
  assert.equal(proof.repo, "arkelythex/senzar");

  for (const file of [
    "src/data/projects.json",
    "src/lib/project-case-studies.ts",
    "src/data/project-proof.json",
  ]) {
    const content = readFileSync(file, "utf8");
    assert.doesNotMatch(
      content,
      /edgetraz|edge-traz|agrotrace/i,
      `${file} still names the retired EdgeTraz/AgroTrace branding`,
    );
  }
  assert.match(String(senzar.videoCaption), /sint[eé]tico/i);
});
