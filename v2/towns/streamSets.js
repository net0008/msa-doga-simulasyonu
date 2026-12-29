import { setsFor as buildingSets } from './buildings.js';
import { shoreSetsFor } from './format.js';

// The two shores share a set cache. Phones still load piers without
// buildings and hold the starting half until an explicit move.
export function createTownStream({ buildings, towns, night, watersId = null }) {
  const isIstanbul = watersId === 'istanbul-bogazi';
  const asked = new Set();
  function load(x, z) {
    const shore = isIstanbul ? [] : shoreSetsFor(x, z);
    const blocks = buildings ? buildingSets(x, z, watersId) : [];
    for (const id of [...shore, ...blocks]) asked.add(id);
    const piers = isIstanbul ? Promise.resolve() : towns.loadSets(shore);
    if (!buildings) return piers;
    const walls = buildings.load(blocks);
    if (!isIstanbul && blocks.includes('south') && !asked.has('lights-south')) {
      asked.add('lights-south');
      night.addLights(new URL('../assets/night/lights-south.bin', import.meta.url));
    }
    return Promise.all([walls, piers]);
  }
  function approach(state) {
    if (!state || !Number.isFinite(state.x)) return;
    const { x, z } = state;
    if ((!isIstanbul && shoreSetsFor(x, z).some(id => !asked.has(id))) ||
        (buildings && buildingSets(x, z, watersId).some(id => !asked.has(id)))) load(x, z);
  }
  return { load, approach };
}
