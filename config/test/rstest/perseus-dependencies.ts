import {beforeAll, expect} from "@rstest/core";

const testsNeedingEmptyWidgetRegistry = ["widgets-pre-registration.test.ts"];

function loadTestDependencies(testPath: string) {
    if (testsNeedingEmptyWidgetRegistry.some((f) => testPath.endsWith(f))) {
        return null;
    }
    if (testPath.includes("packages/perseus-editor/")) {
        return import(
            "../../../packages/perseus-editor/src/testing/test-dependencies"
        );
    }
    if (testPath.includes("packages/perseus/")) {
        return import(
            "../../../packages/perseus/src/testing/test-dependencies"
        );
    }
    return null;
}

beforeAll(async () => {
    const testDependenciesModule = loadTestDependencies(
        expect.getState().testPath ?? "",
    );
    if (!testDependenciesModule) {
        return;
    }
    const [{setDependencies}, {testDependencies}] = await Promise.all([
        import("../../../packages/perseus/src/dependencies"),
        testDependenciesModule,
    ]);
    setDependencies(testDependencies);
});
