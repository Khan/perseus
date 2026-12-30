import path from "node:path";

import ancesdir from "ancesdir";

/**
 * The absolute path of `data-schema.ts` in `@khanacademy/perseus-core`, the
 * file the references are generated from.
 */
export const DATA_SCHEMA_PATH = path.join(
    ancesdir(import.meta.dirname, "pnpm-workspace.yaml"),
    "packages/perseus-core/src/data-schema.ts",
);
