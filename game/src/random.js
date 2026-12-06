// Letterloom — the seeded random numbers behind the loom, so a screenshot seed
// always deals the same board. One file, one job: deterministic randomness.
export function createRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A seed from the page's ?seed=, or a fresh one from the clock. */
export function seedFromUrl(search) {
  const params = new URLSearchParams(search);
  const raw = params.get('seed');
  const parsed = raw === null ? NaN : Number.parseInt(raw, 10);
  if (Number.isFinite(parsed)) return parsed >>> 0;
  return (Date.now() % 2147483647) >>> 0;
}

/** Pick one entry from a weighted bag with `rng`. */
export function pickFromBag(bag, rng) {
  return bag[Math.floor(rng() * bag.length)];
}
