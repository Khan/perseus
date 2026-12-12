// Some test data makes ids with Math.random() as it's imported, such as
// radio choice ids. This makes them the same on every run of
// extract-samples.ts, so the JSON only changes when the data does. It must
// be imported before the test data.
let seed = 1;
// eslint-disable-next-line no-restricted-properties -- seeding it is the point
Math.random = () => {
    // A linear congruential generator (Numerical Recipes' constants).
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
};
