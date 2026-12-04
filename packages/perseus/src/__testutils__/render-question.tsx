import {RenderStateRoot} from "@khanacademy/wonder-blocks-core";
import {render} from "@testing-library/react";
import * as React from "react";

import {PerseusI18nContextProvider} from "../components/i18n-context";
import {
    DependenciesContext,
    useDependencies,
    setDependencies,
} from "../dependencies";
import * as Perseus from "../index";
import {mockStrings} from "../strings";
import {
    testDependenciesV2,
    testDependencies,
} from "../testing/test-dependencies";
import UserInputManager from "../user-input-manager";
import {registerAllWidgetsForTesting} from "../util/register-all-widgets-for-testing";

import type {APIOptions, PerseusDependenciesV2} from "../types";
import type {PerseusRenderer, UserInputMap} from "@khanacademy/perseus-core";
import type {PropsFor} from "@khanacademy/wonder-blocks-core";

type RenderResult = ReturnType<typeof render>;

type ExtraProps = Omit<PropsFor<typeof Perseus.Renderer>, "strings">;

type RenderQuestionOptions = {
    apiOptions?: APIOptions;
    extraProps?: ExtraProps;
    initialUserInput?: UserInputMap;
    problemNum?: number;
    dependencies?: Partial<PerseusDependenciesV2>;
    locale?: string;
    /** Wraps the rendered question, e.g. in a context provider. */
    wrapper?: React.JSXElementConstructor<{children: React.ReactNode}>;
};

export const renderQuestion = (
    question: PerseusRenderer,
    options: RenderQuestionOptions = {},
): {
    container: HTMLElement;
    renderer: Perseus.Renderer;
    rerender: (question: PerseusRenderer, extraProps?: ExtraProps) => void;
    unmount: RenderResult["unmount"];
} => {
    const {
        apiOptions = Object.freeze({}),
        extraProps,
        initialUserInput,
        problemNum = 0,
        dependencies = testDependenciesV2,
        locale = "en",
        wrapper,
    } = options;

    // Provide default dependencies and then let the parameter override
    const depsV2 = {
        ...testDependenciesV2,
        ...dependencies,
    };

    setDependencies(testDependencies);
    registerAllWidgetsForTesting();

    let renderer: Perseus.Renderer | null = null;
    const {container, rerender, unmount} = render(
        <RenderStateRoot>
            <PerseusI18nContextProvider strings={mockStrings} locale={locale}>
                <DependenciesContext.Provider value={depsV2}>
                    <RendererWrapper
                        ref={(node) => (renderer = node)}
                        question={question}
                        apiOptions={apiOptions}
                        initialUserInput={initialUserInput}
                        problemNum={problemNum}
                        extraProps={{
                            ...extraProps,
                            strings: mockStrings,
                        }}
                    />
                </DependenciesContext.Provider>
            </PerseusI18nContextProvider>
        </RenderStateRoot>,
        {wrapper},
    );
    // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
    if (!renderer) {
        throw new Error(`Failed to render!`);
    }
    const renderAgain = (
        question: PerseusRenderer,
        extraProps?: ExtraProps,
    ) => {
        rerender(
            <RenderStateRoot>
                <PerseusI18nContextProvider
                    strings={mockStrings}
                    locale={locale}
                >
                    <DependenciesContext.Provider value={depsV2}>
                        <RendererWrapper
                            ref={(node) => (renderer = node)}
                            question={question}
                            apiOptions={apiOptions}
                            initialUserInput={initialUserInput}
                            problemNum={extraProps?.problemNum ?? problemNum}
                            extraProps={{
                                ...extraProps,
                                strings: mockStrings,
                            }}
                        />
                    </DependenciesContext.Provider>
                </PerseusI18nContextProvider>
            </RenderStateRoot>,
        );
        if (!renderer) {
            throw new Error(`Failed to rerender!`);
        }
    };

    return {container, renderer, rerender: renderAgain, unmount};
};

const RendererWrapper = React.forwardRef<
    Perseus.Renderer,
    {
        question: PerseusRenderer;
        apiOptions: APIOptions;
        extraProps?: PropsFor<typeof Perseus.Renderer>;
        initialUserInput?: UserInputMap;
        problemNum: number;
    }
>(function RendererWithDependencies(props, ref) {
    const dependencies = useDependencies();
    if (props.extraProps?.userInput) {
        throw new Error("HERE");
    }
    return (
        <UserInputManager
            widgets={props.question.widgets}
            problemNum={props.problemNum}
            initialUserInput={props.initialUserInput}
        >
            {({userInput, handleUserInput, initializeUserInput}) => {
                return (
                    <Perseus.Renderer
                        ref={ref}
                        userInput={userInput}
                        handleUserInput={handleUserInput}
                        initializeUserInput={initializeUserInput}
                        content={props.question.content}
                        images={props.question.images}
                        widgets={props.question.widgets}
                        problemNum={props.problemNum}
                        apiOptions={props.apiOptions}
                        strings={mockStrings}
                        {...props.extraProps}
                        {...dependencies}
                    />
                );
            }}
        </UserInputManager>
    );
});
