import puppeteer from 'puppeteer';
import { consola } from 'consola';
import * as chromeLauncher from 'chrome-launcher';

import { loadEnvVars } from './src/utils/loadEnvVars.js';
import { puppeteerRequestHandler } from './src/matchers/index.js';

(async () => {
  await loadEnvVars();

  // STEP 1 - Launch Chrome and connect to it
  consola.start('Launching browser...');
  const chrome = await chromeLauncher.launch({
    startingUrl: process.env.STARTING_URL,
  });
  const browser = await puppeteer.connect({
    browserURL: `http://127.0.0.1:${chrome.port}`,
  });
  consola.success('Done!');

  const page = (await browser.pages())[0];
  await page.setViewport({ width: 1475, height: 1020 });

  // STEP 2 - Intercept Requests
  await page.setRequestInterception(true);
  page.on('request', puppeteerRequestHandler);
  consola.info('Ready to intercept requests.');
})();
