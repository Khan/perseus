/**
 * The 50-input benchmark from the plan: typing into one of 50 numeric
 * inputs, with user input passed down as props from the top (as web
 * Perseus does) against the per-item store (each widget subscribes to its
 * own input). It counts widget renders and adds up React Profiler commit
 * durations over the same keystrokes.
 *
 * Durations in Jest aren't a phone's, but the ratio and the render counts
 * show what the store saves. Run with `pnpm test fifty-inputs` and see the
 * logged table.
 */
import {getSampleItem} from "@internal/perseus-native-samples";
import {FontDataContext} from "@math-blocks/react-common";
import {act, render} from "@testing-library/react-native";
import * as React from "react";
import {Text} from "react-native";

import {loadTestFont} from "../__testutils__/font";
import {ItemRenderer} from "../item-renderer";
import {Renderer} from "../renderer";
import {ItemStoreProvider, useWidgetInput} from "../store/hooks";
import {createItemStore} from "../store/item-store";
import {registerWidget} from "../widgets/registry";

import type {UserInputMap} from "@khanacademy/perseus-core";
import type {FontData} from "@math-blocks/opentype";

jest.mock("../math/math-drawing", () => ({MathDrawing: () => null}));

const KEYSTROKES = 20;
const TARGET = "numeric-input 25";
const item = getSampleItem("stress/fifty-numeric-inputs")!.item;

type Input = {currentValue: string};
let widgetRenders = 0;

/** Props-down: the whole input map lives at the top, as in web Perseus. */
const PropsDownInput = React.createContext<{
    userInput: UserInputMap;
    setInput: (id: string, input: Input) => void;
} | null>(null);
let setPropsDownInput: ((id: string, input: Input) => void) | null = null;
let useStoreWidgets = true;

function NumericInputStub({widgetId}: {widgetId: string}) {
    widgetRenders++;
    const fromContext = React.useContext(PropsDownInput);
    // Which source is used is fixed for a whole run, so hooks stay in order.
    const input = useStoreWidgets
        ? // eslint-disable-next-line react-hooks/rules-of-hooks
          useWidgetInput<Input>(widgetId).input
        : // The stub only stands in for numeric inputs.
          // eslint-disable-next-line no-restricted-syntax
          (fromContext!.userInput[widgetId] as Input);
    return <Text>{input.currentValue}</Text>;
}

function PropsDownItem() {
    const [userInput, setUserInput] = React.useState<UserInputMap>(
        () => createItemStore(item).getState().userInput,
    );
    const setInput = React.useCallback(
        (id: string, input: Input) =>
            // UserInputMap's keys are typed by widget type; this one is
            // always a numeric input.
            // eslint-disable-next-line no-restricted-syntax
            setUserInput((current) => ({...current, [id]: input}) as any),
        [],
    );
    setPropsDownInput = setInput;
    return (
        <PropsDownInput.Provider value={{userInput, setInput}}>
            {/* A new widgets object each render, so the renderer and every
                widget render again, as web Perseus's Renderer does. */}
            <Renderer
                content={item.question.content}
                widgets={{...item.question.widgets}}
            />
        </PropsDownInput.Provider>
    );
}

let fontData: FontData;
beforeAll(async () => {
    fontData = await loadTestFont();
    registerWidget({
        type: "numeric-input",
        inline: true,
        component: NumericInputStub,
    });
});

type Result = {renders: number; commits: number; duration: number};

async function measure(
    element: React.ReactElement,
    type: (value: string) => void,
): Promise<Result> {
    let commits = 0;
    let duration = 0;
    await render(
        <FontDataContext.Provider value={fontData}>
            <React.Profiler
                id="item"
                onRender={(_id, phase, actualDuration) => {
                    if (phase !== "mount") {
                        commits++;
                        duration += actualDuration;
                    }
                }}
            >
                {element}
            </React.Profiler>
        </FontDataContext.Provider>,
    );
    widgetRenders = 0;
    for (let i = 1; i <= KEYSTROKES; i++) {
        await act(async () => type("7".repeat(i)));
    }
    return {renders: widgetRenders, commits, duration};
}

describe("50-input benchmark", () => {
    it("renders far fewer widgets with the store than props-down", async () => {
        // Arrange
        useStoreWidgets = false;
        const propsDown = await measure(<PropsDownItem />, (value) =>
            setPropsDownInput!(TARGET, {currentValue: value}),
        );
        useStoreWidgets = true;
        const store = createItemStore(item);

        // Act
        const withStore = await measure(
            <ItemStoreProvider store={store}>
                <ItemRenderer />
            </ItemStoreProvider>,
            (value) =>
                store
                    .getState()
                    .setWidgetInput([TARGET], {currentValue: value}),
        );

        // Assert
        // eslint-disable-next-line no-console
        console.log(
            [
                `${KEYSTROKES} keystrokes into one of 50 numeric inputs`,
                "| | Widget renders | Commits | Commit time (ms) |",
                "| --- | --- | --- | --- |",
                `| Props down | ${propsDown.renders} | ${propsDown.commits} | ${propsDown.duration.toFixed(2)} |`,
                `| Item store | ${withStore.renders} | ${withStore.commits} | ${withStore.duration.toFixed(2)} |`,
            ].join("\n"),
        );
        expect(withStore.renders).toBe(KEYSTROKES);
        expect(propsDown.renders).toBe(KEYSTROKES * 50);
    });
});
