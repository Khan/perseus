import {ApiOptions, Dependencies} from "@khanacademy/perseus";
import {act, render, screen} from "@testing-library/react";
import {
    userEvent as userEventLib,
    type UserEvent,
} from "@testing-library/user-event";
import * as React from "react";

import {comprehensiveQuestion} from "./__testdata__/all-widgets.testdata";
import ArticleEditor from "./article-editor";
import {
    testDependencies,
    testDependenciesV2,
} from "./testing/test-dependencies";
import {registerAllWidgetsAndEditorsForTesting} from "./util/register-all-widgets-and-editors.testutils";

describe("ArticleEditor", () => {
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
    });

    it("should render", () => {
        // Arrange, Act
        render(
            <ArticleEditor
                dependencies={testDependenciesV2}
                apiOptions={{...ApiOptions.defaults, isArticle: true}}
                previewURL="https://www.example.com"
                onChange={() => {}}
            />,
        );

        // Assert
        expect(screen.getByText("Section 1")).toBeInTheDocument();
    });

    it("should render with 0 issues by default", () => {
        // Arrange, Act
        render(
            <ArticleEditor
                dependencies={testDependenciesV2}
                apiOptions={{...ApiOptions.defaults, isArticle: true}}
                previewURL="https://www.example.com"
                onChange={() => {}}
            />,
        );

        // Assert
        const zeroIssuesPanel = screen.getByText("0 issues");
        expect(zeroIssuesPanel).toBeInTheDocument();
    });

    it("should render with issues when props have issues", async () => {
        render(
            <ArticleEditor
                dependencies={testDependenciesV2}
                apiOptions={{...ApiOptions.defaults, isArticle: true}}
                previewURL="https://www.example.com"
                onChange={() => {}}
                json={[
                    {
                        content:
                            "![test image](https://www.example.com/image.png)",
                        images: {},
                        widgets: {},
                    },
                ]}
            />,
        );

        // Act - open issues panel
        const issuesPanel = screen.getByText("Issues");
        await userEvent.click(issuesPanel);

        // Assert
        expect(screen.getByText("1 issue")).toBeInTheDocument();
        expect(screen.getByText("Warning: image-markdown")).toBeInTheDocument();

        // Act - open the issue details
        const detailAccordion = screen.getByText("Warning: image-markdown");
        await userEvent.click(detailAccordion);

        // Assert
        expect(screen.getByText("Description:")).toBeInTheDocument();
        expect(screen.getByText("Impact:")).toBeInTheDocument();
        expect(screen.getByText("Issue:")).toBeInTheDocument();
    });

    it(
        "should match snapshot for editing disabled for all widgets",
        async () => {
            // Arrange, Act
            const {container} = render(
                <ArticleEditor
                    dependencies={testDependenciesV2}
                    apiOptions={{
                        ...ApiOptions.defaults,
                        isArticle: true,
                        editingDisabled: true, // editing disabled
                    }}
                    imageUploader={() => {}}
                    json={[comprehensiveQuestion]} // question with all widgets
                    onChange={() => {}}
                    previewURL="https://www.example.com"
                />,
            );
            // Wait for plotter's card resizing to settle. RTL logs an error if
            // the resize happens outside an act() call.
            await act(() => Promise.resolve());

            // Assert
            // Note: the interactive-graph movable point renders fill/stroke="none"
            // here because its color now comes from tokenValue(), which reads a CSS
            // custom property. jsdom doesn't define those variables, so it resolves
            // to "" and Raphael renders it as "none". The real color resolves in a
            // browser (covered by Chromatic). See movable-point.tsx / .test.ts.
            expect(container).toMatchSnapshot();
        },
        20_000 /* increase timeout - this is a huge snapshot! */,
    );
});
