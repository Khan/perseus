# @khanacademy/perseus-graph-scene

A very small scene graph for Perseus's graphs, in place of mafs, which only
renders to the browser's SVG DOM.

- **Core** (`.`): a viewport (graph units to pixels, with the origin at
  (0, 0) as in mafs), scene nodes as plain data, a path builder, mafs's
  adaptive curve sampler, line clipping, hit-testing and builders for the
  grid, axes, points, lines, polygons, ellipses, arrowheads, curves and
  text.
- **SVG renderer** (`./svg`): `SceneSvg` and `SvgNode` for the web.
- A Skia renderer lives in Perseus Native.

Kept to what interactive graph and number line need. Anything bigger is a
sign to move to `@math-blocks/figures` instead. Private: it lives on the
Perseus Native branch and isn't published.
