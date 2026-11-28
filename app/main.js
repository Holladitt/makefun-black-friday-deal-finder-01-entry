// Entry point for RealDeal Radar: wires the static sections, the best-deals
// strip, the comparison tables, and the finder onto the page.

import { initFinder, readHash } from './finder.js';
import { renderBestStrip, renderCompare, renderMethod, renderStats } from './render.js';

const $ = (id) => document.getElementById(id);

// Capture the opening hash BEFORE initFinder runs: its first apply() rewrites
// the hash to the finder state, which would drop a #goto=compare request.
const openingHash = readHash();

renderStats($('stat-deals'), $('stat-stores'), $('stat-newlow'));
renderBestStrip($('best-strip'));
renderCompare($('compare-list'));
renderMethod($('method-checked'), $('method-ends'));

initFinder({
  qEl: $('q'),
  catEl: $('cat'),
  storeEl: $('store'),
  minEl: $('minoff'),
  sortEl: $('sort'),
  resetEl: $('reset'),
  gridEl: $('grid'),
  countEl: $('count'),
  emptyEl: $('empty'),
});

// A #goto=compare hash (used by screenshots and shared links) scrolls to the
// comparison section — on first load and on later hash changes alike.
function scrollToGoto(goto) {
  if (goto === 'compare') {
    document.getElementById('compare').scrollIntoView();
  }
}
scrollToGoto(openingHash.goto);
window.addEventListener('hashchange', () => scrollToGoto(readHash().goto));
