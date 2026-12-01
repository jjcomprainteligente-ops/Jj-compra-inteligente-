import { defineConfig } from '@playwright/test';
import path from 'node:path';
import { tmpdir } from 'node:os';

// Captures stay private. A mobile browser viewport is not a physical iPhone test.
const evidence = process.env.JJ_VISUAL_EVIDENCE_DIR ?? path.join(tmpdir(), 'jj-visual-v2-' + Date.now());
export default defineConfig({
  testDir: './tests/visual-fidelity', workers: 1, retries: 0, timeout: 90_000,
  outputDir: path.join(evidence, 'artifacts'),
  reporter: [['line'], ['json', { outputFile: path.join(evidence, 'results.json') }]],
  use: {
    baseURL: process.env.JJ_VISUAL_BASE_URL ?? 'http://127.0.0.1:8102',
    timezoneId: 'UTC', storageState: { cookies: [], origins: [] }, trace: 'off', screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium-desktop', use: { browserName: 'chromium', viewport: { width: 1280, height: 1000 },
      launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium', args: ['--no-sandbox'] } } },
    ...[{ width: 375, height: 812 }, { width: 430, height: 932 }].map(viewport => ({
      name: `webkit-${viewport.width}`, use: { browserName: 'webkit' as const, viewport,
        isMobile: true, hasTouch: true, deviceScaleFactor: 2,
        launchOptions: process.env.PLAYWRIGHT_WEBKIT_EXECUTABLE_PATH
          ? { executablePath: process.env.PLAYWRIGHT_WEBKIT_EXECUTABLE_PATH } : {} },
    })),
  ],
});
