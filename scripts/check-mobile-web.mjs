/** Browser-like smoke test for the exported Expo web companion. Requires its preview server. */
import assert from 'node:assert/strict';
import { JSDOM, VirtualConsole } from 'jsdom';

const errors = [];
const virtualConsole = new VirtualConsole();
virtualConsole.on('error', (...args) => errors.push(args.join(' ')));
virtualConsole.on('jsdomError', (error) => errors.push(error.message));

const previewUrl = process.env.MOBILE_PREVIEW_URL || 'http://localhost:3130/';
const dom = await JSDOM.fromURL(previewUrl, { resources: 'usable', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole });
await new Promise((resolve) => setTimeout(resolve, 4000));
const { document } = dom.window;
const root = document.getElementById('root');
assert.ok(root && root.innerHTML.length > 100, 'Mobile root must contain rendered content, not a blank shell');
assert.ok(root.textContent.includes('Your wellbeing, one small step at a time.'), 'Patient dashboard heading must render');
assert.ok(root.textContent.includes('PREVENTIVE HEALTHSPAN PREVIEW'), 'Healthspan preview must render');

const urgentButton = [...document.querySelectorAll('[role="button"]')].find((element) => element.textContent === 'I need urgent support');
assert.ok(urgentButton, 'Urgent-support control must render');
urgentButton.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }));
await new Promise((resolve) => setTimeout(resolve, 200));
assert.ok(root.textContent.includes('Immediate support options'), 'Urgent-support control must reveal crisis help');
assert.ok(root.textContent.includes('Tele-MANAS: 14416'), 'Regional crisis routing must render');
assert.deepEqual(errors, [], 'Exported mobile app must not throw browser JavaScript errors');
console.log(`PASS: ${previewUrl} renders the patient dashboard, healthspan preview, and urgent-support flow.`);
dom.window.close();
