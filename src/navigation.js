/**
 * Arrow-key navigation engine for the calculator keypad.
 *
 * Builds a directional navigation map based on button geometry and layout,
 * allowing predictable keyboard navigation across responsive layouts.
 *
 * Navigation is precomputed for performance,
 * recalculated only when the layout changes
 * (e.g., mobile ↔ desktop or inverse keypad toggle).
 */

let navigationMap = new Map();
const layoutQuery = window.matchMedia('(min-width: 768px)');

/**
 * Gets bounding rectangles of each navigation zone (standard and scientific keypad).
 */
function getZoneRectangles() {
  const zones = document.querySelectorAll('[data-nav-zone]');
  const rectangles = {};

  zones.forEach(zone => {
    rectangles[zone.dataset.navZone] = zone.getBoundingClientRect();
  });

  return rectangles;
}

function getButtonCenters(buttons) {
  return buttons.map(btn => {
    const rect = btn.getBoundingClientRect();
    return {
      btn,
      zone: btn.closest('[data-nav-zone]')?.dataset.navZone ?? 'default',
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
  });
}

/**
 * Returns true if two zones are stacked vertically (mobile layout).
 */
function areZonesStacked(zoneA, zoneB, zoneRectangles) {
  const a = zoneRectangles[zoneA];
  const b = zoneRectangles[zoneB];

  if (!a || !b) return false;

  // No vertical overlap ➝ stacked
  return a.bottom <= b.top || b.bottom <= a.top;
}

/**
 * Returns squared distance between two points.
 * Used for proximity comparison without computing square roots.
 */
function getSquaredDistance(a, b) {
  return (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
}

/**
 * Builds a navigation map according to the following constraints:
 * - Horizontal movement may cross zones only in a desktop layout.
 * - Vertical movement may cross zones only when stacked (mobile).
 */
export function buildNavigationMap() {
  const buttons = Array.from(document.querySelectorAll('#keypad-container button:not([hidden])'));

  const zoneRectangles = getZoneRectangles();
  const navNodes = getButtonCenters(buttons);

  navigationMap.clear();

  for (const current of navNodes) {
    const neighbors = {};

    for (const direction of ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']) {
      let candidates = navNodes.filter(node => node !== current);

      const directionTests = {
        ArrowUp: node => node.y < current.y,
        ArrowDown: node => node.y > current.y,
        ArrowLeft: node => node.x < current.x,
        ArrowRight: node => node.x > current.x
      };

      candidates = candidates.filter(directionTests[direction]);

      if (direction === 'ArrowUp' || direction === 'ArrowDown') {
        candidates = candidates.filter(node => {
          if (node.zone === current.zone) return true;

          return areZonesStacked(current.zone, node.zone, zoneRectangles);
        });
      }

      candidates.sort((a, b) => getSquaredDistance(a, current) - getSquaredDistance(b, current));
      neighbors[direction] = candidates[0]?.btn ?? null;
    }

    navigationMap.set(current.btn, neighbors);
  }
}

function enableArrowNavigation() {
  document.addEventListener('keydown', e => {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    if (!navigationMap.size) return;

    const activeButton = document.activeElement;
    const entry = navigationMap.get(activeButton);
    if (!entry) return;

    const next = entry[e.key];
    if (!next) return;

    e.preventDefault();
    next.focus();
  });
}

export function initNavigation() {
  buildNavigationMap();

  layoutQuery.addEventListener('change', () => {
    buildNavigationMap();
  });

  enableArrowNavigation();
}
