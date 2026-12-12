# @khanacademy/perseus-graph-logic

The interactive graph widget's logic, with no React and no DOM, so web
Perseus and Perseus Native share one copy:

- the graph state types, actions and reducer, and the start state
- snapping, movement constraints and the math helpers
- the screen reader descriptions of each graph type (`GraphStrings` is the
  subset of `PerseusStrings` they use)
- the equation string and axis tick and label calculations
- `vec`, copied from mafs, so none of this needs mafs

Private: it lives on the Perseus Native branch and isn't published.
