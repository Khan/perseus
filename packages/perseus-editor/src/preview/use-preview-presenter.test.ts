import {rs} from "@rstest/core";
import {renderHook, act, waitFor} from "@testing-library/react";
import invariant from "tiny-invariant";

import {PREVIEW_MESSAGE_SOURCE} from "./message-types";
import {usePreviewPresenter} from "./use-preview-presenter";

import type {ParentToIframeMessage, PreviewContent} from "./message-types";
import type {Mock} from "@rstest/core";

const mockAxeRun = rs.fn().mockResolvedValue({
    violations: [],
    incomplete: [],
});

rs.mock("axe-core", () => ({
    __esModule: true,
    default: {
        configure: rs.fn(),
        run: mockAxeRun,
    },
}));

const scanQuestionContent: PreviewContent = {
    type: "question",
    data: {
        question: {content: "What is 2+2?", widgets: {}, images: {}},
        apiOptions: {readOnly: true},
        linterContext: {contentType: "exercise", highlightLint: false},
    },
};

describe("usePreviewPresenter", () => {
    let mockIframeElement: {dataset: {[key: string]: string | undefined}};
    let mockParentWindow: typeof window.parent;
    let mockPostMessage: Mock;

    beforeEach(() => {
        mockAxeRun.mockResolvedValue({violations: [], incomplete: []});

        mockPostMessage = rs.fn();
        // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
        mockParentWindow = {
            postMessage: mockPostMessage,
        } as unknown as Window;

        // Mock iframe element with dataset
        mockIframeElement = {
            dataset: {
                mobile: "false",
                lintGutter: "false",
            },
        };

        // Override window properties
        rs.spyOn(window, "frameElement", "get").mockReturnValue(
            // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
            mockIframeElement as unknown as HTMLIFrameElement,
        );
        rs.spyOn(window, "parent", "get").mockReturnValue(mockParentWindow);
    });

    function dispatchToPresenter(data: ParentToIframeMessage) {
        window.dispatchEvent(
            new MessageEvent("message", {
                data,
                source: mockParentWindow,
            }),
        );
    }

    // Returns the first a11y-report message posted to the parent window.
    function getA11yReport() {
        const reportCall = mockPostMessage.mock.calls.find(
            (call) => call[0].type === "a11y-report",
        );
        invariant(reportCall, "expected an a11y-report message");
        return reportCall[0];
    }

    // Enables scanning, sends content at the given version, runs the debounced
    // scan, and returns the instanceId of the single violation it reports.
    async function runScanForVersion(contentVersion: number): Promise<string> {
        act(() => {
            dispatchToPresenter({
                source: PREVIEW_MESSAGE_SOURCE,
                type: "set-a11y-scanning-enabled",
                enabled: true,
            });
            dispatchToPresenter({
                source: PREVIEW_MESSAGE_SOURCE,
                type: "content-data",
                content: scanQuestionContent,
                contentVersion,
            });
        });
        // Wait for debounce to time out and do axe-core scan
        act(() => {
            rs.advanceTimersByTime(1500);
        });
        await waitFor(() => {
            expect(mockPostMessage).toHaveBeenCalledWith(
                expect.objectContaining({type: "a11y-report"}),
                "/",
            );
        });
        return getA11yReport().violations[0].instanceId;
    }

    describe("initialization", () => {
        it("initializes with null content", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            expect(result.current.content).toBeNull();
            expect(result.current.isMobile).toBe(false);
            expect(result.current.hasLintGutter).toBe(false);
        });

        it("reads iframe configuration from dataset", () => {
            mockIframeElement.dataset = {
                mobile: "true",
                lintGutter: "true",
            };

            const {result} = renderHook(() => usePreviewPresenter());

            expect(result.current.isMobile).toBe(true);
            expect(result.current.hasLintGutter).toBe(true);
        });

        it("sends iframe-ready message on mount", async () => {
            renderHook(() => usePreviewPresenter());

            await waitFor(() => {
                expect(mockParentWindow.postMessage).toHaveBeenCalledWith(
                    {
                        source: PREVIEW_MESSAGE_SOURCE,
                        type: "iframe-ready",
                    },
                    "/",
                );
            });
        });

        it("throws error when not used within an iframe", () => {
            rs.spyOn(window, "frameElement", "get").mockReturnValue(null);
            // React logs the thrown render error even though it is caught.
            rs.spyOn(console, "error").mockImplementation(() => {});
            rs.spyOn(process.stderr, "write").mockImplementation(() => false);

            expect(() => {
                renderHook(() => usePreviewPresenter());
            }).toThrow("usePreviewPresenter must be used within an iframe");
        });

        it("sets up message event listener", () => {
            const addEventListenerSpy = rs.spyOn(window, "addEventListener");

            renderHook(() => usePreviewPresenter());

            expect(addEventListenerSpy).toHaveBeenCalledWith(
                "message",
                expect.any(Function),
            );
        });

        it("cleans up message event listener on unmount", () => {
            const removeEventListenerSpy = rs.spyOn(
                window,
                "removeEventListener",
            );

            const {unmount} = renderHook(() => usePreviewPresenter());

            unmount();

            expect(removeEventListenerSpy).toHaveBeenCalledWith(
                "message",
                expect.any(Function),
            );
        });
    });

    describe("receiving content-data message", () => {
        const createContentDataMessage = (
            content: PreviewContent,
        ): ParentToIframeMessage => ({
            source: PREVIEW_MESSAGE_SOURCE,
            type: "content-data",
            content,
            contentVersion: 1,
        });

        it("updates data when receiving content-data message", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            const questionContent: PreviewContent = {
                type: "question",
                data: {
                    question: {
                        content: "What is 2+2?",
                        widgets: {},
                        images: {},
                    },
                    apiOptions: {readOnly: true},
                    linterContext: {
                        contentType: "exercise",
                        highlightLint: false,
                    },
                },
            };

            const message = createContentDataMessage(questionContent);

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: message,
                        source: mockParentWindow,
                    }),
                );
            });

            expect(result.current.content).toEqual(questionContent);
        });

        it("updates data for hint content", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            const hintContent: PreviewContent = {
                type: "hint",
                data: {
                    hint: {
                        content: "Try this approach...",
                        widgets: {},
                        images: {},
                    },
                    pos: 0,
                    apiOptions: {},
                    linterContext: {
                        contentType: "exercise",
                        highlightLint: false,
                    },
                },
            };

            const message = createContentDataMessage(hintContent);

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: message,
                        source: mockParentWindow,
                    }),
                );
            });

            expect(result.current.content).toEqual(hintContent);
        });

        it("updates data for article content", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            const articleContent: PreviewContent = {
                type: "article-section",
                data: {
                    article: {
                        content: "# Article Title\n\nArticle content",
                        widgets: {},
                        images: {},
                    },
                    apiOptions: {},
                    linterContext: {
                        contentType: "article",
                        highlightLint: false,
                    },
                },
            };

            const message = createContentDataMessage(articleContent);

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: message,
                        source: mockParentWindow,
                    }),
                );
            });

            expect(result.current.content).toEqual(articleContent);
        });

        it("updates data for article-all content", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            const articleAllContent: PreviewContent = {
                type: "article-all",
                data: {
                    article: [
                        {content: "Section 1", widgets: {}, images: {}},
                        {content: "Section 2", widgets: {}, images: {}},
                    ],
                    apiOptions: {},
                },
            };

            const message = createContentDataMessage(articleAllContent);

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: message,
                        source: mockParentWindow,
                    }),
                );
            });

            expect(result.current.content).toEqual(articleAllContent);
        });

        it("ignores content-data from non-parent source", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
            const mockOtherWindow = {
                postMessage: rs.fn(),
            } as unknown as Window;

            const message: ParentToIframeMessage = {
                source: PREVIEW_MESSAGE_SOURCE,
                type: "content-data",
                content: {
                    type: "question",
                    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
                    data: {} as any,
                },
                contentVersion: 1,
            };

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: message,
                        source: mockOtherWindow,
                    }),
                );
            });

            // Data should remain null
            expect(result.current.content).toBeNull();
        });

        it("updates data multiple times", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            const content1: PreviewContent = {
                type: "question",
                data: {
                    question: {
                        content: "Question 1",
                        widgets: {},
                        images: {},
                    },
                    apiOptions: {},
                    linterContext: {
                        contentType: "exercise",
                        highlightLint: false,
                    },
                },
            };

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: createContentDataMessage(content1),
                        source: mockParentWindow,
                    }),
                );
            });

            expect(result.current.content).toEqual(content1);

            const content2: PreviewContent = {
                type: "hint",
                data: {
                    hint: {content: "Hint 1", widgets: {}, images: {}},
                    pos: 0,
                    apiOptions: {},
                    linterContext: {
                        contentType: "exercise",
                        highlightLint: false,
                    },
                },
            };

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: createContentDataMessage(content2),
                        source: mockParentWindow,
                    }),
                );
            });

            expect(result.current.content).toEqual(content2);
        });
    });

    describe("receiving iframe-init message", () => {
        it("sets content and a11yScanningEnabled together from one message", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            const questionContent: PreviewContent = {
                type: "question",
                data: {
                    question: {
                        content: "What is 2+2?",
                        widgets: {},
                        images: {},
                    },
                    apiOptions: {readOnly: true},
                    linterContext: {
                        contentType: "exercise",
                        highlightLint: false,
                    },
                },
            };

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            source: PREVIEW_MESSAGE_SOURCE,
                            type: "iframe-init",
                            content: questionContent,
                            a11yScanningEnabled: true,
                            contentVersion: 1,
                        },
                        source: mockParentWindow,
                    }),
                );
            });

            expect(result.current.content).toEqual(questionContent);
            expect(result.current.a11yScanningEnabled).toBe(true);
        });

        it("handles null content (nothing sent yet)", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            source: PREVIEW_MESSAGE_SOURCE,
                            type: "iframe-init",
                            content: null,
                            a11yScanningEnabled: false,
                            contentVersion: 0,
                        },
                        source: mockParentWindow,
                    }),
                );
            });

            expect(result.current.content).toBeNull();
            expect(result.current.a11yScanningEnabled).toBe(false);
        });
    });

    describe("receiving set-a11y-scanning-enabled message", () => {
        it("enables scanning when told to", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            expect(result.current.a11yScanningEnabled).toBe(false);

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            source: PREVIEW_MESSAGE_SOURCE,
                            type: "set-a11y-scanning-enabled",
                            enabled: true,
                        },
                        source: mockParentWindow,
                    }),
                );
            });

            expect(result.current.a11yScanningEnabled).toBe(true);
        });
    });

    describe("axe-core scanning", () => {
        const enableA11yScanning = () => {
            window.dispatchEvent(
                new MessageEvent("message", {
                    data: {
                        source: PREVIEW_MESSAGE_SOURCE,
                        type: "set-a11y-scanning-enabled",
                        enabled: true,
                    },
                    source: mockParentWindow,
                }),
            );
        };

        const sendContent = (content: PreviewContent, contentVersion = 1) => {
            window.dispatchEvent(
                new MessageEvent("message", {
                    data: {
                        source: PREVIEW_MESSAGE_SOURCE,
                        type: "content-data",
                        content,
                        contentVersion,
                    },
                    source: mockParentWindow,
                }),
            );
        };

        const questionContent = (text: string): PreviewContent => ({
            type: "question",
            data: {
                question: {content: text, widgets: {}, images: {}},
                apiOptions: {readOnly: true},
                linterContext: {
                    contentType: "exercise",
                    highlightLint: false,
                },
            },
        });

        it("rescans once the in-flight scan settles when content changed mid-scan", async () => {
            // Arrange: hold the first scan open so the second request lands
            // while it is still running.
            const contentContainerRef = {
                current: document.createElement("div"),
            };
            let finishFirstScan: (results: unknown) => void = () => {};
            mockAxeRun.mockImplementationOnce(
                () =>
                    new Promise((resolve) => {
                        finishFirstScan = resolve;
                    }),
            );

            renderHook(() => usePreviewPresenter({contentContainerRef}));

            act(() => {
                enableA11yScanning();
                sendContent(questionContent("What is 2+2?"));
            });
            act(() => {
                rs.advanceTimersByTime(1500);
            });
            await waitFor(() => {
                expect(mockAxeRun).toHaveBeenCalledTimes(1);
            });

            // Act: new content arrives and its debounce fires while the first
            // scan is still in flight, then the first scan finishes.
            act(() => {
                sendContent(questionContent("What is 3+3?"));
            });
            act(() => {
                rs.advanceTimersByTime(1500);
            });
            expect(mockAxeRun).toHaveBeenCalledTimes(1);

            await act(async () => {
                finishFirstScan({violations: [], incomplete: []});
            });

            // Assert
            await waitFor(() => {
                expect(mockAxeRun).toHaveBeenCalledTimes(2);
            });
        });

        it("posts an a11y-report message 1500ms after content changes while scanning is enabled", async () => {
            // Arrange
            const contentContainerRef = {
                current: document.createElement("div"),
            };

            renderHook(() => usePreviewPresenter({contentContainerRef}));

            // Act
            act(() => {
                enableA11yScanning();
                sendContent({
                    type: "question",
                    data: {
                        question: {
                            content: "What is 2+2?",
                            widgets: {},
                            images: {},
                        },
                        apiOptions: {readOnly: true},
                        linterContext: {
                            contentType: "exercise",
                            highlightLint: false,
                        },
                    },
                });
            });

            act(() => {
                rs.advanceTimersByTime(1500);
            });

            // Assert
            await waitFor(() => {
                expect(mockAxeRun).toHaveBeenCalledWith(
                    expect.objectContaining({
                        include: contentContainerRef.current,
                    }),
                    expect.objectContaining({elementRef: true}),
                );
            });

            expect(mockParentWindow.postMessage).toHaveBeenCalledWith(
                expect.objectContaining({type: "a11y-report"}),
                "/",
            );
        });
    });

    describe("receiving highlight-issues message", () => {
        it("resolves instanceIds to elements via the latest scan's element map", async () => {
            // Arrange
            const targetElement = document.createElement("button");
            const contentContainerRef = {
                current: document.createElement("div"),
            };

            mockAxeRun.mockResolvedValue({
                violations: [
                    {
                        id: "button-name",
                        helpUrl: "https://example.com",
                        help: "Buttons must have discernible text",
                        impact: "serious",
                        nodes: [
                            {
                                element: targetElement,
                                all: [],
                                any: [],
                                none: [],
                            },
                        ],
                    },
                ],
                incomplete: [],
            });

            const {result} = renderHook(() =>
                usePreviewPresenter({contentContainerRef}),
            );

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            source: PREVIEW_MESSAGE_SOURCE,
                            type: "set-a11y-scanning-enabled",
                            enabled: true,
                        },
                        source: mockParentWindow,
                    }),
                );
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            source: PREVIEW_MESSAGE_SOURCE,
                            type: "content-data",
                            content: {
                                type: "question",
                                data: {
                                    question: {
                                        content: "What is 2+2?",
                                        widgets: {},
                                        images: {},
                                    },
                                    apiOptions: {readOnly: true},
                                    linterContext: {
                                        contentType: "exercise",
                                        highlightLint: false,
                                    },
                                },
                            },
                            contentVersion: 1,
                        },
                        source: mockParentWindow,
                    }),
                );
            });

            act(() => {
                rs.advanceTimersByTime(1500);
            });

            await waitFor(() => {
                expect(mockParentWindow.postMessage).toHaveBeenCalledWith(
                    expect.objectContaining({type: "a11y-report"}),
                    "/",
                );
            });

            const instanceId = getA11yReport().violations[0].instanceId;

            // Act
            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            source: PREVIEW_MESSAGE_SOURCE,
                            type: "highlight-issues",
                            instanceIds: [instanceId],
                            contentVersion: 1,
                        },
                        source: mockParentWindow,
                    }),
                );
            });

            // Assert
            expect(result.current.highlightTargets).toEqual([targetElement]);
        });

        it("ignores a highlight-issues whose contentVersion is stale", async () => {
            // Arrange
            const targetElement = document.createElement("button");
            const contentContainerRef = {
                current: document.createElement("div"),
            };
            mockAxeRun.mockResolvedValue({
                violations: [
                    {
                        id: "button-name",
                        helpUrl: "https://example.com",
                        help: "Buttons must have discernible text",
                        impact: "serious",
                        nodes: [
                            {
                                element: targetElement,
                                all: [],
                                any: [],
                                none: [],
                            },
                        ],
                    },
                ],
                incomplete: [],
            });
            const {result} = renderHook(() =>
                usePreviewPresenter({contentContainerRef}),
            );
            const instanceId = await runScanForVersion(1);

            // Act: a highlight command stamped with a superseded version.
            act(() => {
                dispatchToPresenter({
                    source: PREVIEW_MESSAGE_SOURCE,
                    type: "highlight-issues",
                    instanceIds: [instanceId],
                    contentVersion: 2,
                });
            });

            // Assert
            expect(result.current.highlightTargets).toEqual([]);
        });
    });

    describe("receiving clear-highlights message", () => {
        it("resets highlightTargets to empty", async () => {
            // Arrange
            const targetElement = document.createElement("button");
            const contentContainerRef = {
                current: document.createElement("div"),
            };

            mockAxeRun.mockResolvedValue({
                violations: [
                    {
                        id: "button-name",
                        helpUrl: "https://example.com",
                        help: "Buttons must have discernible text",
                        impact: "serious",
                        nodes: [
                            {
                                element: targetElement,
                                all: [],
                                any: [],
                                none: [],
                            },
                        ],
                    },
                ],
                incomplete: [],
            });

            const {result} = renderHook(() =>
                usePreviewPresenter({contentContainerRef}),
            );

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            source: PREVIEW_MESSAGE_SOURCE,
                            type: "set-a11y-scanning-enabled",
                            enabled: true,
                        },
                        source: mockParentWindow,
                    }),
                );
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            source: PREVIEW_MESSAGE_SOURCE,
                            type: "content-data",
                            content: {
                                type: "question",
                                data: {
                                    question: {
                                        content: "What is 2+2?",
                                        widgets: {},
                                        images: {},
                                    },
                                    apiOptions: {readOnly: true},
                                    linterContext: {
                                        contentType: "exercise",
                                        highlightLint: false,
                                    },
                                },
                            },
                            contentVersion: 1,
                        },
                        source: mockParentWindow,
                    }),
                );
            });

            act(() => {
                rs.advanceTimersByTime(1500);
            });

            await waitFor(() => {
                expect(mockParentWindow.postMessage).toHaveBeenCalledWith(
                    expect.objectContaining({type: "a11y-report"}),
                    "/",
                );
            });

            const instanceId = getA11yReport().violations[0].instanceId;

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            source: PREVIEW_MESSAGE_SOURCE,
                            type: "highlight-issues",
                            instanceIds: [instanceId],
                            contentVersion: 1,
                        },
                        source: mockParentWindow,
                    }),
                );
            });

            expect(result.current.highlightTargets).toEqual([targetElement]);

            // Act
            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            source: PREVIEW_MESSAGE_SOURCE,
                            type: "clear-highlights",
                        },
                        source: mockParentWindow,
                    }),
                );
            });

            // Assert
            expect(result.current.highlightTargets).toEqual([]);
        });
    });

    describe("clearing highlights on a content-version change", () => {
        it("clears highlightTargets when the content version changes", async () => {
            // Arrange
            const targetElement = document.createElement("button");
            const contentContainerRef = {
                current: document.createElement("div"),
            };
            mockAxeRun.mockResolvedValue({
                violations: [
                    {
                        id: "button-name",
                        helpUrl: "https://example.com",
                        help: "Buttons must have discernible text",
                        impact: "serious",
                        nodes: [
                            {
                                element: targetElement,
                                all: [],
                                any: [],
                                none: [],
                            },
                        ],
                    },
                ],
                incomplete: [],
            });
            const {result} = renderHook(() =>
                usePreviewPresenter({contentContainerRef}),
            );
            const instanceId = await runScanForVersion(1);
            act(() => {
                dispatchToPresenter({
                    source: PREVIEW_MESSAGE_SOURCE,
                    type: "highlight-issues",
                    instanceIds: [instanceId],
                    contentVersion: 1,
                });
            });
            expect(result.current.highlightTargets).toEqual([targetElement]);

            // Act: a newer edit arrives.
            act(() => {
                dispatchToPresenter({
                    source: PREVIEW_MESSAGE_SOURCE,
                    type: "content-data",
                    content: scanQuestionContent,
                    contentVersion: 2,
                });
            });

            // Assert
            expect(result.current.highlightTargets).toEqual([]);
        });
    });

    describe("reportHeight", () => {
        it("sends height-update message", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            act(() => {
                result.current.reportHeight(500);
            });

            expect(mockParentWindow.postMessage).toHaveBeenCalledWith(
                {
                    source: PREVIEW_MESSAGE_SOURCE,
                    type: "height-update",

                    height: 500,
                },
                "/",
            );
        });

        it("sends multiple height updates", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            act(() => {
                result.current.reportHeight(300);
            });

            act(() => {
                result.current.reportHeight(600);
            });

            // 1 iframe-ready + 2 height-updates
            expect(mockParentWindow.postMessage).toHaveBeenCalledTimes(3);

            // Check the height update calls
            // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
            const calls = (mockParentWindow.postMessage as Mock).mock.calls;
            expect(calls[1][0]).toEqual({
                source: PREVIEW_MESSAGE_SOURCE,
                type: "height-update",

                height: 300,
            });
            expect(calls[2][0]).toEqual({
                source: PREVIEW_MESSAGE_SOURCE,
                type: "height-update",

                height: 600,
            });
        });

        it("reportHeight function reference remains stable", () => {
            const {result, rerender} = renderHook(() => usePreviewPresenter());

            const firstReportHeight = result.current.reportHeight;
            rerender();
            const secondReportHeight = result.current.reportHeight;

            expect(firstReportHeight).toBe(secondReportHeight);
        });
    });

    describe("message filtering", () => {
        it("ignores messages from different source window", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
            const differentWindow = {} as Window;

            const message: ParentToIframeMessage = {
                source: PREVIEW_MESSAGE_SOURCE,
                type: "content-data",

                content: {
                    type: "question",
                    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
                    data: {} as any,
                },
                contentVersion: 1,
            };

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: message,
                        source: differentWindow,
                    }),
                );
            });

            // Data should remain null
            expect(result.current.content).toBeNull();
        });

        it("ignores messages without correct source identifier", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            source: "wrong-source",
                            type: "content-data",

                            content: {},
                        },
                        source: mockParentWindow,
                    }),
                );
            });

            // Data should remain null
            expect(result.current.content).toBeNull();
        });

        it("ignores non-Perseus messages", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            type: "random-message",
                            payload: "data",
                        },
                        source: mockParentWindow,
                    }),
                );
            });

            // Should not crash or change state
            expect(result.current.content).toBeNull();
        });

        it("ignores malformed messages", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: null,
                        source: mockParentWindow,
                    }),
                );
            });

            expect(result.current.content).toBeNull();

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: "string-data",
                        source: mockParentWindow,
                    }),
                );
            });

            expect(result.current.content).toBeNull();
        });
    });

    describe("dataset configuration variations", () => {
        it.each([true, false])("handles mobile='%s' string", (isMobile) => {
            mockIframeElement.dataset = {
                id: "test-id",
                mobile: isMobile.toString(),
                lintGutter: "false",
            };

            const {result} = renderHook(() => usePreviewPresenter());

            expect(result.current.isMobile).toBe(isMobile);
        });

        it("handles mobile as any other string (treated as false)", () => {
            mockIframeElement.dataset = {
                id: "test-id",
                mobile: "yes",
                lintGutter: "false",
            };

            const {result} = renderHook(() => usePreviewPresenter());

            expect(result.current.isMobile).toBe(false);
        });

        it.each([true, false])(
            "handles lintGutter='%s' string",
            (lintGutter) => {
                mockIframeElement.dataset = {
                    id: "test-id",
                    mobile: "false",
                    lintGutter: lintGutter.toString(),
                };

                const {result} = renderHook(() => usePreviewPresenter());

                expect(result.current.hasLintGutter).toBe(lintGutter);
            },
        );

        it("handles undefined dataset values", () => {
            mockIframeElement.dataset = {
                id: "required-id",
                mobile: undefined,
                lintGutter: undefined,
            };

            const {result} = renderHook(() => usePreviewPresenter());

            expect(result.current.isMobile).toBe(false);
            expect(result.current.hasLintGutter).toBe(false);
        });
    });

    describe("complex scenarios", () => {
        it("handles full lifecycle: init -> request -> receive data -> report height", async () => {
            const {result} = renderHook(() => usePreviewPresenter());

            // 1. Hook should request data on init
            await waitFor(() => {
                expect(mockParentWindow.postMessage).toHaveBeenCalledWith(
                    expect.objectContaining({
                        type: "iframe-ready",
                    }),
                    "/",
                );
            });

            // 2. Receive content data
            const content: PreviewContent = {
                type: "question",
                data: {
                    question: {content: "Test", widgets: {}, images: {}},
                    apiOptions: {},
                    linterContext: {
                        contentType: "exercise",
                        highlightLint: false,
                    },
                },
            };

            act(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            source: PREVIEW_MESSAGE_SOURCE,
                            type: "content-data",
                            content,
                            contentVersion: 1,
                        },
                        source: mockParentWindow,
                    }),
                );
            });

            expect(result.current.content).toEqual(content);

            // 3. Report height
            act(() => {
                result.current.reportHeight(350);
            });

            expect(mockParentWindow.postMessage).toHaveBeenCalledWith(
                expect.objectContaining({
                    type: "height-update",
                    height: 350,
                }),
                "/",
            );
        });

        it("handles rapid content updates", () => {
            const {result} = renderHook(() => usePreviewPresenter());

            const contents: PreviewContent[] = [
                {
                    type: "question",
                    data: {
                        question: {content: "Q1", widgets: {}, images: {}},
                        apiOptions: {},
                        linterContext: {
                            contentType: "exercise",
                            highlightLint: false,
                        },
                    },
                },
                {
                    type: "hint",
                    data: {
                        hint: {content: "H1", widgets: {}, images: {}},
                        pos: 0,
                        apiOptions: {},
                        linterContext: {
                            contentType: "exercise",
                            highlightLint: false,
                        },
                    },
                },
                {
                    type: "article-section",
                    data: {
                        article: {content: "A1", widgets: {}, images: {}},
                        apiOptions: {},
                        linterContext: {
                            contentType: "article",
                            highlightLint: false,
                        },
                    },
                },
            ];

            // Send all updates in quick succession
            act(() => {
                contents.forEach((content, index) => {
                    window.dispatchEvent(
                        new MessageEvent("message", {
                            data: {
                                source: PREVIEW_MESSAGE_SOURCE,
                                type: "content-data",
                                content,
                                contentVersion: index + 1,
                            },
                            source: mockParentWindow,
                        }),
                    );
                });
            });

            // Should have the last content
            expect(result.current.content).toEqual(contents[2]);
        });
    });
});
