import path from "node:path";

import ancesdir from "ancesdir";

const CORE_SRC = path.join(
    ancesdir(import.meta.dirname, "pnpm-workspace.yaml"),
    "packages/perseus-core/src",
);

/**
 * The absolute path of `data-schema.ts` in `@khanacademy/perseus-core`, the
 * file the item and widget options types are generated from.
 */
export const DATA_SCHEMA_PATH = path.join(CORE_SRC, "data-schema.ts");

/**
 * The absolute path of `validation.types.ts` in `@khanacademy/perseus-core`,
 * the file the user input types are generated from.
 */
export const VALIDATION_TYPES_PATH = path.join(CORE_SRC, "validation.types.ts");
