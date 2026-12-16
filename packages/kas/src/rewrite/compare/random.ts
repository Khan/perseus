/** A source of random numbers in [0, 1), like `Math.random`. */
export type Rng = () => number;

/** The default source, for parity with the old KAS. */
export function defaultRng(): number {
    return Math.random();
}

/**
 * A seeded source (mulberry32), so tests and the A/B harness can make
 * random comparisons repeatable. Only tests and the harness, which aren't
 * production code, use it, hence `@internal`.
 *
 * @internal
 */
export function seededRng(seed: number): Rng {
    let state = seed >>> 0;
    return function next(): number {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

type ValueGenerator = () => number;

export function constantGenerator(value: number): ValueGenerator {
    return () => value;
}

export function floatGenerator(
    rng: Rng,
    min: number,
    max: number,
): ValueGenerator {
    return () => rng() * (max - min) + min;
}

export function intGenerator(
    rng: Rng,
    min: number,
    max: number,
): ValueGenerator {
    return () => Math.floor(rng() * (max - min + 1)) + min;
}

/**
 * The values tried for every variable, in order: always -1, 0 and 1, then
 * two ints and two floats at each magnitude up to 1000. Checking ints too
 * matters for expressions like (-2)^x, which are NaN for any fractional x.
 */
export function variableValueGenerators(rng: Rng): ValueGenerator[] {
    const randomValueGenerators = [
        // magnitude <= 1:
        floatGenerator(rng, 0, 1),
        floatGenerator(rng, -1, 0),
        // magnitude <= 10:
        intGenerator(rng, 0, 10),
        intGenerator(rng, -10, 0),
        floatGenerator(rng, 0, 10),
        floatGenerator(rng, -10, 0),
        // magnitude <= 100:
        intGenerator(rng, 0, 100),
        intGenerator(rng, -100, 0),
        floatGenerator(rng, 0, 100),
        floatGenerator(rng, -100, 0),
        // magnitude <= 1000:
        intGenerator(rng, 0, 1000),
        intGenerator(rng, -1000, 0),
        floatGenerator(rng, 0, 1000),
        floatGenerator(rng, -1000, 0),
    ];
    return [
        constantGenerator(-1),
        constantGenerator(0),
        constantGenerator(1),
        ...randomValueGenerators,
        ...randomValueGenerators,
    ];
}
