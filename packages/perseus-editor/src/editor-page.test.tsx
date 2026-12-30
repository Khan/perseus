import {Dependencies, Util} from "@khanacademy/perseus";
import {
    CoreWidgetRegistry,
    generateOrdererOption,
    generateTestPerseusRenderer,
    getDefaultAnswerArea,
    type Hint,
    type PerseusItem,
    type PerseusOrdererWidgetOptions,
    type PerseusRenderer,
} from "@khanacademy/perseus-core";
import {act, render, screen, waitFor} from "@testing-library/react";
import {userEvent as userEventLib} from "@testing-library/user-event";
import * as React from "react";

import {earthMoonImage} from "../../perseus/src/widgets/image/__testdata__/image.testdata";

import EditorPage from "./editor-page";
import {
    testDependencies,
    testDependenciesV2,
} from "./testing/test-dependencies";
import {registerAllWidgetsAndEditorsForTesting} from "./util/register-all-widgets-and-editors.testutils";

import type {UserEvent} from "@testing-library/user-event";

describe("EditorPage", () => {
    beforeAll(() => {
        registerAllWidgetsAndEditorsForTesting();
    });

    let userEvent: UserEvent;
    beforeEach(() => {
        userEvent = userEventLib.setup({
            advanceTimers: rs.advanceTimersByTime,
        });

        rs.spyOn(Dependencies, "getDependencies").mockReturnValue(
            testDependencies,
        );
        Dependencies.setDependencies(testDependencies);
    });

    // Regression (LEMS-3252)
    it("updates static toggle correctly", async () => {
        let callbackValue: any = null;

        const question: PerseusRenderer = {
            content: "[[☃ categorizer 1]]",
            images: {},
            widgets: {
                "categorizer 1": {
                    type: "categorizer",
                    static: false, // <= important
                    options: {
                        items: ["Zero", "One", "Uno"],
                        categories: ["Column 0", "Column 1"],
                        values: [0, 1, 1],
                        randomizeItems: false,
                    },
                },
            },
        };

        const {rerender} = render(
            <EditorPage
                dependencies={testDependenciesV2}
                question={question}
                onChange={(next) => (callbackValue = next)}
                previewDevice="desktop"
                previewURL=""
                itemId="itemId"
                jsonMode={false}
                widgetsAreOpen={true}
            />,
        );

        const staticSwitch = screen.getByRole("switch", {name: "Static"});
        await userEvent.click(staticSwitch);

        expect(staticSwitch).not.toBeChecked();
        expect(question.widgets["categorizer 1"].static).toBe(false);
        expect(callbackValue.question.widgets["categorizer 1"].static).toBe(
            true,
        );

        rerender(
            <EditorPage
                dependencies={testDependenciesV2}
                question={callbackValue.question}
                onChange={(next) => (callbackValue = next)}
                previewDevice="desktop"
                previewURL=""
                itemId="itemId"
                jsonMode={false}
                widgetsAreOpen={true}
            />,
        );

        expect(staticSwitch).toBeChecked();
    });

    it("updates Orderer state correctly", async () => {
        const onChangeMock = rs.fn();

        const imageUrl =
            "https://ka-perseus-graphie.s3.amazonaws.com/6e68574abb61d2b4a12644d777006fcfa8a73cff.png";
        const noAltImage = `![](${imageUrl})`;
        const altImage = `![a fox](${imageUrl})`;
        // "[" is a special char in UserEvent, so I need to do it twice when typing
        const altImageTyped = `![[a fox](${imageUrl})`;

        const startWidgetOptions: PerseusOrdererWidgetOptions = {
            options: [
                {
                    content: noAltImage,
                    widgets: {},
                    images: {},
                },
            ],
            correctOptions: [
                {
                    content: noAltImage,
                    widgets: {},
                    images: {},
                },
            ],
            otherOptions: [],
            height: "normal",
            layout: "horizontal",
        };

        const startRenderer: PerseusRenderer = {
            content: "[[☃ orderer 1]]",
            widgets: {
                "orderer 1": {
                    type: "orderer",
                    options: startWidgetOptions,
                },
            },
            images: {},
        };

        render(
            <EditorPage
                dependencies={testDependenciesV2}
                question={startRenderer}
                onChange={onChangeMock}
                previewDevice="desktop"
                previewURL=""
                itemId="itemId"
                jsonMode={false}
                widgetsAreOpen={true}
            />,
        );

        const input = screen.getByDisplayValue(noAltImage);
        await userEvent.clear(input);
        await userEvent.type(input, altImageTyped);

        // Verify the mock was called
        expect(onChangeMock).toHaveBeenCalled();

        // Get the widget options directly to avoid having to mock the entire PerseusItem
        const widgetOptions =
            onChangeMock.mock.lastCall?.[0].question.widgets["orderer 1"]
                .options;

        // Verify the options were updated correctly
        expect(widgetOptions).toEqual(
            expect.objectContaining({
                correctOptions: [generateOrdererOption(altImage)],
                options: [generateOrdererOption(altImage)],
            }),
        );
    });

    it("should disable editor components when editingDisabled is set", () => {
        const question: PerseusRenderer = {
            content: "[[☃ categorizer 1]]",
            images: {},
            widgets: {
                "categorizer 1": {
                    type: "categorizer",
                    static: false, // <= important
                    options: {
                        items: ["Zero", "One", "Uno"],
                        categories: ["Column 0", "Column 1"],
                        values: [0, 1, 1],
                        randomizeItems: false,
                    },
                },
            },
        };

        render(
            <EditorPage
                dependencies={testDependenciesV2}
                question={question}
                onChange={() => {}}
                apiOptions={{editingDisabled: true}}
                previewDevice="desktop"
                previewURL=""
                itemId="itemId"
                jsonMode={false}
                widgetsAreOpen={true}
            />,
        );

        // Check that main textarea is disabled
        const textarea = screen.getByPlaceholderText(
            "Type your question here...",
        );
        expect(textarea).toBeDisabled();

        // Check that add widget button is disabled
        const widgetSelect = screen.getByTestId("editor__widget-select");
        expect(widgetSelect).toBeDisabled();
    });

    it("should sync json state when props change in JSON mode", async () => {
        // Arrange
        const initialQuestion: PerseusRenderer = {
            content: "Initial content",
            images: {},
            widgets: {},
        };

        const updatedQuestion: PerseusRenderer = {
            content: "Updated content from parent",
            images: {},
            widgets: {},
        };

        const onChangeMock = rs.fn();

        const {rerender} = render(
            <EditorPage
                dependencies={testDependenciesV2}
                question={initialQuestion}
                onChange={onChangeMock}
                previewDevice="desktop"
                previewURL=""
                itemId="itemId"
                jsonMode={true}
                widgetsAreOpen={true}
            />,
        );

        // Act
        rerender(
            <EditorPage
                dependencies={testDependenciesV2}
                question={updatedQuestion}
                onChange={onChangeMock}
                previewDevice="desktop"
                previewURL=""
                itemId="itemId"
                jsonMode={true}
                widgetsAreOpen={true}
            />,
        );

        // Assert
        expect(
            screen.getByDisplayValue(/Updated content from parent/),
        ).toBeInTheDocument();
    });

    it("sets a new Definition widget's togglePrompt to the text selection", async () => {
        const onChangeMock = rs.fn();

        const startRenderer: PerseusRenderer = {
            content: "That's an onomatopoeia!",
            widgets: {},
            images: {},
        };

        render(
            <EditorPage
                dependencies={testDependenciesV2}
                question={startRenderer}
                onChange={onChangeMock}
                previewDevice="desktop"
                previewURL=""
                itemId="itemId"
                jsonMode={false}
                widgetsAreOpen={true}
            />,
        );

        // eslint-disable-next-line no-restricted-syntax
        const textarea = screen.getByRole("textbox") as HTMLTextAreaElement;
        expect(textarea).toBeInTheDocument();

        textarea.setSelectionRange(10, 22);

        const select = screen.getByTestId("editor__widget-select");
        await userEvent.selectOptions(select, "Definition");

        expect(onChangeMock).toHaveBeenCalledWith({
            hints: [],
            answerArea: getDefaultAnswerArea(),
            question: {
                content: "That's an [[☃ definition 1]]!",
                images: {},
                widgets: {
                    "definition 1": {
                        options: {
                            definition: "",
                            togglePrompt: "onomatopoeia",
                        },
                        type: "definition",
                        version: {
                            major: 0,
                            minor: 0,
                        },
                    },
                },
            },
        });
    });

    it("leaves a new Definition widget's togglePrompt empty when no text is selected", async () => {
        // Arrange
        const onChangeMock = rs.fn();
        render(
            <EditorPage
                dependencies={testDependenciesV2}
                question={{content: "", widgets: {}, images: {}}}
                onChange={onChangeMock}
                previewDevice="desktop"
                previewURL=""
                itemId="itemId"
                jsonMode={false}
                widgetsAreOpen={true}
            />,
        );

        // Act
        await userEvent.selectOptions(
            screen.getByTestId("editor__widget-select"),
            "Definition",
        );

        // Assert
        const widget =
            onChangeMock.mock.lastCall?.[0].question.widgets["definition 1"];
        expect(widget.options).toEqual({togglePrompt: "", definition: ""});
    });

    it("inserts a new widget from the widget dropdown", async () => {
        // Arrange
        const onChangeMock = rs.fn();
        render(
            <EditorPage
                dependencies={testDependenciesV2}
                question={{content: "", widgets: {}, images: {}}}
                onChange={onChangeMock}
                previewDevice="desktop"
                previewURL=""
                itemId="itemId"
                jsonMode={false}
                widgetsAreOpen={true}
            />,
        );

        // Act
        await userEvent.selectOptions(
            screen.getByTestId("editor__widget-select"),
            "Drop down",
        );

        // Assert
        expect(
            onChangeMock.mock.lastCall?.[0].question.widgets["dropdown 1"],
        ).toEqual({
            type: "dropdown",
            options: {
                placeholder: "",
                choices: [{content: "", correct: false}],
            },
            version: {major: 0, minor: 0},
        });
    });

    it("converts image markdown to an image widget when the issue CTA is clicked", async () => {
        // Arrange
        const imageUrl = earthMoonImage.url;
        rs.spyOn(Util, "getImageSizeModern").mockResolvedValue([
            earthMoonImage.width,
            earthMoonImage.height,
        ]);

        const onChangeMock = rs.fn();
        const question: PerseusRenderer = {
            content: `Which planet is this? ![The Earth](${imageUrl})`,
            images: {
                [earthMoonImage.url]: {
                    width: earthMoonImage.width,
                    height: earthMoonImage.height,
                },
            },
            widgets: {},
        };

        render(
            <EditorPage
                dependencies={testDependenciesV2}
                question={question}
                onChange={onChangeMock}
                previewDevice="desktop"
                previewURL=""
                itemId="itemId"
                jsonMode={false}
                widgetsAreOpen={true}
            />,
        );

        // The panel starts collapsed, so open it to reach the issue's CTA.
        await userEvent.click(screen.getByText("Issues"));

        // Act
        await userEvent.click(
            screen.getByRole("button", {
                name: "Convert all image markdown to widget",
            }),
        );

        // Assert
        // The conversion awaits the image's dimensions before it reports back.
        await waitFor(() => expect(onChangeMock).toHaveBeenCalled());
        expect(onChangeMock.mock.lastCall?.[0].question).toEqual(
            expect.objectContaining({
                content: "Which planet is this? [[☃ image 1]]",
                widgets: expect.objectContaining({
                    "image 1": expect.objectContaining({
                        type: "image",
                        options: expect.objectContaining({
                            alt: "The Earth",
                            backgroundImage: {
                                url: imageUrl,
                                width: earthMoonImage.width,
                                height: earthMoonImage.height,
                            },
                        }),
                    }),
                }),
            }),
        );
    });

    describe("insertWidgetAtCursor", () => {
        function renderEditorPage({
            question,
            hints = [],
            onChange = () => {},
            editingDisabled = false,
        }: {
            question: PerseusRenderer;
            hints?: Hint[];
            onChange?: (item: PerseusItem) => void;
            editingDisabled?: boolean;
        }) {
            const ref = React.createRef<EditorPage>();
            const props = {
                dependencies: testDependenciesV2,
                question,
                onChange,
                apiOptions: {editingDisabled},
                previewDevice: "desktop",
                previewURL: "",
                itemId: "itemId",
                jsonMode: false,
                widgetsAreOpen: true,
            } as const;
            const {rerender} = render(
                <EditorPage ref={ref} {...props} hints={hints} />,
            );
            return {
                insertWidgetAtCursor: (
                    widgetType: string,
                    options?: Record<string, unknown>,
                ) => {
                    let result: boolean | undefined;
                    act(() => {
                        result = ref.current!.insertWidgetAtCursor(
                            widgetType,
                            options,
                        );
                    });
                    return result;
                },
                rerenderWithHints: (newHints: Hint[]) =>
                    rerender(
                        <EditorPage ref={ref} {...props} hints={newHints} />,
                    ),
            };
        }

        function getContentTextareas() {
            return screen.getAllByRole<HTMLTextAreaElement>("textbox", {
                name: "Markdown content",
            });
        }

        // Puts the cursor (or selection) in a textarea, then moves focus
        // away, like a host app opening a modal.
        async function selectThenBlur(
            textarea: HTMLTextAreaElement,
            start: number,
            end: number = start,
        ) {
            await userEvent.click(textarea);
            textarea.setSelectionRange(start, end);
            await userEvent.click(document.body);
        }

        it("inserts at the cursor of the question editor", async () => {
            // Arrange
            const onChange = rs.fn();
            const {insertWidgetAtCursor} = renderEditorPage({
                question: generateTestPerseusRenderer({
                    content: "Hello world",
                }),
                onChange,
            });
            const [questionTextarea] = getContentTextareas();
            await selectThenBlur(questionTextarea, 6);

            // Act
            const result = insertWidgetAtCursor("dropdown");

            // Assert
            expect(result).toBe(true);
            expect(onChange.mock.lastCall?.[0].question.content).toBe(
                "Hello [[☃ dropdown 1]]world",
            );
        });

        it("inserts at the cursor of the last-focused hint", async () => {
            // Arrange
            const onChange = rs.fn();
            const {insertWidgetAtCursor} = renderEditorPage({
                question: generateTestPerseusRenderer({content: "Question"}),
                hints: [generateTestPerseusRenderer({content: "Hint text"})],
                onChange,
            });
            const [questionTextarea, hintTextarea] = getContentTextareas();
            await selectThenBlur(questionTextarea, 0);
            await selectThenBlur(hintTextarea, 4);

            // Act
            const result = insertWidgetAtCursor("dropdown");

            // Assert
            expect(result).toBe(true);
            const item = onChange.mock.lastCall?.[0];
            expect(item.hints[0].content).toBe("Hint[[☃ dropdown 1]] text");
            expect(item.question.content).toBe("Question");
        });

        it("replaces the selected text", async () => {
            // Arrange
            const onChange = rs.fn();
            const {insertWidgetAtCursor} = renderEditorPage({
                question: generateTestPerseusRenderer({
                    content: "Hello big world",
                }),
                onChange,
            });
            const [questionTextarea] = getContentTextareas();
            await selectThenBlur(questionTextarea, 6, 10);

            // Act
            insertWidgetAtCursor("dropdown");

            // Assert
            expect(onChange.mock.lastCall?.[0].question.content).toBe(
                "Hello [[☃ dropdown 1]]world",
            );
        });

        it("pads a block widget into its own paragraph", async () => {
            // Arrange
            const onChange = rs.fn();
            const {insertWidgetAtCursor} = renderEditorPage({
                question: generateTestPerseusRenderer({
                    content: "Hello world",
                }),
                onChange,
            });
            const [questionTextarea] = getContentTextareas();
            await selectThenBlur(questionTextarea, 6);

            // Act
            insertWidgetAtCursor("image");

            // Assert
            expect(onChange.mock.lastCall?.[0].question.content).toBe(
                "Hello \n\n[[☃ image 1]]\n\nworld",
            );
        });

        it("merges the given options over the widget's default options", async () => {
            // Arrange
            const onChange = rs.fn();
            const {insertWidgetAtCursor} = renderEditorPage({
                question: generateTestPerseusRenderer({content: ""}),
                onChange,
            });
            const [questionTextarea] = getContentTextareas();
            await selectThenBlur(questionTextarea, 0);
            const backgroundImage = {
                url: "https://example.com/earth.png",
                width: 200,
                height: 100,
            };

            // Act
            insertWidgetAtCursor("image", {backgroundImage});

            // Assert
            expect(
                onChange.mock.lastCall?.[0].question.widgets["image 1"].options,
            ).toEqual({
                ...CoreWidgetRegistry.getDefaultWidgetOptions("image"),
                backgroundImage,
            });
        });

        it("appends to the end of the question when no editor has been focused", () => {
            // Arrange
            const onChange = rs.fn();
            const {insertWidgetAtCursor} = renderEditorPage({
                question: generateTestPerseusRenderer({content: "Hello"}),
                onChange,
            });

            // Act
            const result = insertWidgetAtCursor("dropdown");

            // Assert
            expect(result).toBe(false);
            expect(onChange.mock.lastCall?.[0].question.content).toBe(
                "Hello[[☃ dropdown 1]]",
            );
        });

        it("appends to the end of the question when the last-focused hint was removed", async () => {
            // Arrange
            const onChange = rs.fn();
            const {insertWidgetAtCursor, rerenderWithHints} = renderEditorPage({
                question: generateTestPerseusRenderer({content: "Hello"}),
                hints: [generateTestPerseusRenderer({content: "Hint"})],
                onChange,
            });
            const [, hintTextarea] = getContentTextareas();
            await selectThenBlur(hintTextarea, 0);
            rerenderWithHints([]);

            // Act
            const result = insertWidgetAtCursor("dropdown");

            // Assert
            expect(result).toBe(false);
            expect(onChange.mock.lastCall?.[0].question.content).toBe(
                "Hello[[☃ dropdown 1]]",
            );
        });

        it("does nothing when editing is disabled", () => {
            // Arrange
            const onChange = rs.fn();
            const {insertWidgetAtCursor} = renderEditorPage({
                question: generateTestPerseusRenderer({content: "Hello"}),
                onChange,
                editingDisabled: true,
            });

            // Act
            const result = insertWidgetAtCursor("dropdown");

            // Assert
            expect(result).toBe(false);
            expect(onChange).not.toHaveBeenCalled();
        });
    });
});

/**********************************************************/
/* NOTE: snapshot tests are in found in
/* packages/perseus-editor/src/editor-page-snapshot.test.tsx
/*
/* Please add new snapshot tests there instead of this file!
/**********************************************************/
