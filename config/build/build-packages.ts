#!/usr/bin/env -S node --import @swc-node/register/esm-register
import {parseArgs} from "node:util";

import {build} from "vite";

import {createPackageConfig} from "./utils/create-package-config";
import {getPublishedPackageNames} from "./utils/get-published-package-names";

import type {BuildOptions} from "./types";

const {values} = parseArgs({
    options: {
        configEnvironment: {type: "string"},
        watch: {type: "boolean"},
    },
    strict: true,
});

const options: BuildOptions = {
    environment: values.configEnvironment,
    watch: values.watch,
};

for (const packageName of getPublishedPackageNames()) {
    await build(createPackageConfig(packageName, options));
}
