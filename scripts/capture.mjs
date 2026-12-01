/* Capture the running preview without touching the app server.
 *
 * Exit 75: temporary navigation/browser infrastructure failure.
 * Exit 1:  script, rendering, or app defect.
 */
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const url = process.env.CAPTURE_URL;
const output = process.env.CAPTURE_DIR;
const runtime = process.env.RUNTIME_DIR || process.env.OMGITHUB_RUNTIME_DIR || '';

if (!url || !output) {
  console.error('Set CAPTURE_URL and CAPTURE_DIR.');
  process.exit(1);
}

const startedAt = performance.now();
const elapsed = () => ((performance.now() - startedAt) / 1000).toFixed(2);
const log = (label, detail = '') => {
  console.log(`[timing] capture ${label}: ${elapsed()}s${detail ? ` ${detail}` : ''}`);
};

function captureError(message, exitCode = 1, cause) {
  const error = new Error(message);
  error.exitCode = exitCode;
  if (cause) error.cause = cause;
  return error;
}
const transient = (message, cause) => captureError(message, 75, cause);

const playwrightRoot = process.env.OMGITHUB_PLAYWRIGHT_ROOT || join(homedir(), '.local/share/omgithub-playwright');
const requireRuntime = createRequire(join(playwrightRoot, 'package.json'));
let chromium;
try {
  ({ chromium } = requireRuntime('playwright'));
} catch (error) {
  console.error('Playwright is unavailable:', error.message);
  process.exit(75);
}

if (runtime) {
  try {
    const { instrument } = requireRuntime(join(runtime, 'scripts/wip-screenshots.cjs'));
    instrument({ chromium });
  } catch (error) {
    console.error('WIP screenshot instrumentation unavailable:', error.message);
  }
}

let config;
try {
  config = JSON.parse(readFileSync(join(playwrightRoot, process.platform === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8'));
} catch (error) {
  console.error('Browser configuration is unavailable:', error.message);
  process.exit(75);
}
if (process.platform === 'linux' && !process.env.DISPLAY) {
  try {
    process.env.DISPLAY = ':' + readFileSync(join(playwrightRoot, 'display'), 'utf8').trim();
  } catch (error) {
    console.error('Display metadata is unavailable:', error.message);
  }
}

try {
  mkdirSync(output, { recursive: true });
} catch (error) {
  console.error('Cannot create CAPTURE_DIR:', error.message);
  process.exit(1);
}

const origin = (() => { try { return new URL(url).origin; } catch { return ''; } })();
const sameOrigin = (value) => {
  try { return new URL(value).origin === origin; } catch { return false; }
};
const noise = (value) => {
  try { return new URL(value).pathname === '/favicon.ico'; } catch { return false; }
};

const views = [
  { name: 'desktop', width: 1280, height: 800, mobile: false, settle: 3400 },
  { name: 'mobile', width: 390, height: 844, mobile: true, settle: 3400 },
];

let browser;
let exitCode = 0;

try {
  const launchStart = performance.now();
  try {
    browser = await chromium.launch({
      ...config.browser.launchOptions,
      args: [
        ...(config.browser.launchOptions?.args || []),
        // A headed window that is partially offscreen can be treated as
        // occluded and throttled to ~1 fps, freezing CSS animations and the
        // game loop mid-capture.
        '--disable-background-timer-throttling',
        '--disable-backgrounding-occluded-windows',
        '--disable-renderer-backgrounding',
      ],
      timeout: 30000,
    });
  } catch (error) {
    throw transient(`browser launch failed: ${error.message}`, error);
  }
  log('browser launch', `${((performance.now() - launchStart) / 1000).toFixed(2)}s`);

  for (const view of views) {
    const pageStart = performance.now();
    let page;
    try {
      page = await browser.newPage({
        viewport: { width: view.width, height: view.height },
        ...(view.mobile ? { isMobile: true, hasTouch: true, deviceScaleFactor: 1 } : {}),
      });
    } catch (error) {
      throw transient(`could not open ${view.name} page: ${error.message}`, error);
    }
    page.setDefaultTimeout(30000);
    // Background pages throttle requestAnimationFrame, which stalls
    // Playwright's actionability checks. Keep the captured page foregrounded.
    await page.bringToFront().catch(() => {});

    const failures = [];
    page.on('pageerror', (error) => failures.push(`pageerror: ${error.message}`));
    page.on('console', (message) => {
      if (message.type() === 'error') failures.push(`console: ${message.text()}`);
    });
    page.on('requestfailed', (request) => {
      if (sameOrigin(request.url()) && !noise(request.url())) {
        failures.push(`request failed: ${request.url()} ${request.failure()?.errorText || ''}`.trim());
      }
    });
    page.on('response', (response) => {
      if (response.status() >= 400 && sameOrigin(response.url()) && !noise(response.url())) {
        failures.push(`HTTP ${response.status()}: ${response.url()}`);
      }
    });

    try {
      let response;
      try {
        response = await page.goto(url, { waitUntil: 'load', timeout: 45000 });
      } catch (error) {
        throw transient(`${view.name} navigation failed: ${error.message}`, error);
      }
      if (!response) throw transient(`${view.name} navigation returned no response`);
      if (!response.ok()) {
        const status = response.status();
        if (status === 408 || status === 429 || status >= 500) {
          throw transient(`${view.name} preview returned HTTP ${status}`);
        }
        throw captureError(`${view.name} preview returned HTTP ${status}`);
      }

      try {
        await page.locator('#app').waitFor({ state: 'visible', timeout: 20000 });
        await page.waitForFunction(() => document.fonts.status === 'loaded', null, { timeout: 20000, polling: 100 });
        await page.locator('#loading').waitFor({ state: 'hidden', timeout: 20000 });
        await page.locator('#startBtn').waitFor({ state: 'visible', timeout: 20000 });
      } catch (error) {
        throw captureError(`${view.name} title screen did not render: ${error.message}`, 1, error);
      }

      // Start the run through the real click handler. A synthetic click avoids
      // Playwright's frame-based stability gate, which can stall on the
      // continuously animated title screen even when the button is visible.
      try {
        const clicked = await page.evaluate(() => {
          const button = document.getElementById('startBtn');
          if (!button) return false;
          button.click();
          return true;
        });
        if (!clicked) throw new Error('start button is missing');
      } catch (error) {
        throw captureError(`${view.name} could not start the game: ${error.message}`, 1, error);
      }

      try {
        await page.waitForFunction(() => window.__game?.state === 'playing', null, { timeout: 20000, polling: 100 });
        await page.waitForFunction(() => {
          const game = window.__game;
          return Boolean(game?.renderer?.info?.render?.calls > 0);
        }, null, { timeout: 15000, polling: 100 });
      } catch (error) {
        throw captureError(`${view.name} did not reach a rendered play state: ${error.message}`, 1, error);
      }

      // The wave banner is a cosmetic intro card. Finish its animation so the
      // evidence shows the corridor and fighters rather than a title overlay.
      await page.evaluate(() => {
        for (const animation of document.getElementById('waveBanner')?.getAnimations?.() || []) {
          try { animation.finish(); } catch { /* ignore finished animations */ }
        }
      }).catch(() => {});

      await page.waitForTimeout(view.settle);

      const path = join(output, `final-${view.name}.png`);
      try {
        await page.screenshot({ path, timeout: 30000 });
      } catch (error) {
        if (error.name === 'TimeoutError' || !browser.isConnected()) {
          throw transient(`${view.name} screenshot failed: ${error.message}`, error);
        }
        throw captureError(`${view.name} screenshot failed: ${error.message}`, 1, error);
      }
      if (!existsSync(path) || statSync(path).size === 0) {
        throw captureError(`${view.name} screenshot was not written: ${path}`);
      }
      log(`${view.name} capture`, `${path} (${statSync(path).size} bytes, ${((performance.now() - pageStart) / 1000).toFixed(2)}s)`);

      if (failures.length) {
        throw captureError(`${view.name} rendered with errors: ${failures.join(' | ')}`);
      }
    } finally {
      await page.close().catch((error) => console.error(`${view.name} page close failed:`, error.message));
    }
  }

  log('complete');
} catch (error) {
  console.error(error?.stack || error);
  exitCode = error?.exitCode || 1;
} finally {
  await browser?.close().catch((error) => {
    console.error('browser close failed:', error.message);
    if (!exitCode) exitCode = 75;
  });
}

process.exit(exitCode);
