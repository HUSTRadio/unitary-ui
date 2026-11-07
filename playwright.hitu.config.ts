import { defineConfig } from "@playwright/test";
import base from "./playwright.config";

export default defineConfig({
  ...base,
  testMatch: ["hitu-character.spec.ts", "motion-hitu.spec.ts"],
  outputDir: ".scratch/hitu-characters/browser-results",
  use: { ...base.use, baseURL: process.env.UNITARY_HITU_PREVIEW },
  webServer: undefined,
});
