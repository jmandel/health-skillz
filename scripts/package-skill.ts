#!/usr/bin/env bun
/**
 * Package the Claude skill as a .zip file.
 * Builds SKILL.md from partials, includes scripts and references.
 */

import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync, mkdirSync } from "fs";
import { tmpdir } from "os";
import { join, dirname } from "path";
import { $ } from "bun";
import { buildAgentSkill } from "../skill/build-skill";

const PROJECT_DIR = dirname(dirname(import.meta.path));
const SKILL_DIR = join(PROJECT_DIR, "skill", "health-record-assistant");
const SCRIPTS_DIR = join(SKILL_DIR, "scripts");
const REFERENCES_DIR = join(SKILL_DIR, "references");
const OUTPUT_ZIP = join(PROJECT_DIR, "skill", "health-record-assistant.zip");

// Default base URL for static builds (CI/artifacts)
const DEFAULT_BASE_URL = "https://health-skillz.joshuamandel.com";

async function main() {
  const baseUrl = process.env.BASE_URL || DEFAULT_BASE_URL;
  console.log(`Building skill with base URL: ${baseUrl}`);

  const stagingDir = join(tmpdir(), `health-record-assistant-package-${Date.now()}-${process.pid}`);
  const stagingScriptsDir = join(stagingDir, "scripts");
  const stagingReferencesDir = join(stagingDir, "references");

  try {
    mkdirSync(stagingScriptsDir, { recursive: true });
    mkdirSync(stagingReferencesDir, { recursive: true });

    // Build SKILL.md from partials
    const skillMd = buildAgentSkill(baseUrl);
    writeFileSync(join(stagingDir, "SKILL.md"), skillMd);
    console.log("✓ Built SKILL.md from partials");

    // Render scripts and references with the same base URL as SKILL.md.
    if (existsSync(SCRIPTS_DIR)) {
      for (const file of readdirSync(SCRIPTS_DIR)) {
        const content = readFileSync(join(SCRIPTS_DIR, file), "utf-8").replaceAll("{{BASE_URL}}", baseUrl);
        writeFileSync(join(stagingScriptsDir, file), content);
      }
    }

    if (existsSync(REFERENCES_DIR)) {
      for (const file of readdirSync(REFERENCES_DIR)) {
        const content = readFileSync(join(REFERENCES_DIR, file), "utf-8").replaceAll("{{BASE_URL}}", baseUrl);
        writeFileSync(join(stagingReferencesDir, file), content);
      }
    }

    // Remove old zip if exists
    if (existsSync(OUTPUT_ZIP)) {
      await $`rm ${OUTPUT_ZIP}`;
    }

    // Create zip with SKILL.md, scripts/, and references/
    console.log("Packaging skill...");
    await $`cd ${stagingDir} && zip -r ${OUTPUT_ZIP} SKILL.md scripts/ references/`;
  } finally {
    rmSync(stagingDir, { recursive: true, force: true });
  }

  console.log(`\n✓ Created ${OUTPUT_ZIP}`);
}

main().catch(console.error);
