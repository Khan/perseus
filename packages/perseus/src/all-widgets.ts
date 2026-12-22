import basicWidgets from "./basic-widgets";
import extraWidgets from "./extra-widgets";

import type {WidgetExports} from "./types";

// eslint-disable-next-line @typescript-eslint/consistent-type-assertions
export default [
    ...basicWidgets,
    ...extraWidgets,
] as ReadonlyArray<WidgetExports>;
