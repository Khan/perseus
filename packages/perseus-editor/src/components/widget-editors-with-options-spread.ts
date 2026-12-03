// We're migrating widget editors to take a single options={object} prop
// instead of having their options spread into the props. This will improve
// type safety and dev ergonomics. To enable the migration to happen
// incrementally, this file lists the editors that have *not* yet been migrated.
// TODO(benchristel): delete this file once the migration is complete.
//  The migration is complete when the array is empty.
export const widgetEditorsWithOptionsSpread = [
    "categorizer",
    "cs-program",
    "definition",
    "dropdown",
    "explanation",
    "expression",
    "fill-in-the-blank",
    "free-response",
    "graded-group",
    "graded-group-set",
    "grapher",
    "group",
    "iframe",
    "image",
    "input-number",
    "interaction",
    "interactive-graph",
    "label-image",
    "matcher",
    "matrix",
    "measurer",
    "number-line",
    "numeric-input",
    "orderer",
    "phet-simulation",
    "plotter",
    "python-program",
    "radio",
    "sorter",
    "table",
    "video",
];
