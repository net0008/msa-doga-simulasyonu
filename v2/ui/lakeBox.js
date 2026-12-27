import { CURRENT_WATERS } from '../../src/sim/waters/current.js';

const IS_TURKIYE = CURRENT_WATERS.id !== 'tahoe-emerald';

// The whole lake's box (x east, z south, m): Lake Tahoe or Salda Gölü depending on active waters.
export const LAKE_BOX = Object.freeze(
  IS_TURKIYE
    ? { x0: -4800, x1: 5200, z0: -4800, z1: 4200 }
    : { x0: -5800, x1: 15400, z0: -33000, z1: 3200 },
);
// the enlarged chart's lake base: the square the widest zoom shows round the lake's middle
export const LAKE_CHART = Object.freeze(
  IS_TURKIYE
    ? { x0: -6000, x1: 6000, z0: -6000, z1: 6000 }
    : { x0: -14400, x1: 24000, z0: -34100, z1: 16300 },
);
