import { defineConfig } from "@playwright/test";
import base from "./playwright.config";

export default defineConfig({
  ...base,
  projects: base.projects?.filter(project => project.name === "chromium"),
  testMatch: ["illustration-character.spec.ts", "motion-illustration.spec.ts", "illustration-scene.spec.ts", "illustration-scene-native.spec.ts"],
  outputDir: ".scratch/illustration-characters/browser-results",
  use: { ...base.use, baseURL: process.env.UNITARY_ILLUSTRATION_PREVIEW },
  webServer: undefined,
});
