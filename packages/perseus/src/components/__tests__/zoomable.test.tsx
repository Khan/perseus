import {describe, beforeEach, it} from "@rstest/core";
import {act, fireEvent, render, screen, waitFor} from "@testing-library/react";
import {userEvent as userEventLib} from "@testing-library/user-event";
import * as React from "react";

import AssetContext from "../../asset-context";
import Zoomable, {ENTRANCE_TRANSITION_DURATION_MS} from "../zoomable";

import type {Mock} from "@rstest/core";
import type {UserEvent} from "@testing-library/user-event";

const mockSize = (
    el: HTMLElement | null | undefined,
    size: {
        height: number;
        width: number;
    },
) => {
    if (el) {
        rs.spyOn(el, "offsetWidth", "get").mockImplementation(() => size.width);
        rs.spyOn(el, "offsetHeight", "get").mockImplementation(
            () => size.height,
        );
    }
};

// Zoomable applies its transition styles only once its content has become
// visible, so they tell us that measuring has finished. Waiting on the DOM
// like this, instead of flushing timers a set number of times, means these
// tests don't break when the number of render passes changes.
async function waitForVisible(container: HTMLElement) {
    await waitFor(() => {
        // eslint-disable-next-line testing-library/no-node-access, @typescript-eslint/consistent-type-assertions
        const rootNode = container.firstElementChild as HTMLElement;
        expect(rootNode.style.transitionDuration).toBe(
            `${ENTRANCE_TRANSITION_DURATION_MS}ms`,
        );
    });
}

// The zoomable does some measuring after the initial render to determine what
// its zoomed-out scaling should be. So on initial render, we want to wait for
// this process so that we "see" the measured component state.
async function renderAndWaitForVisible(component: React.ReactElement) {
    const result = render(component);

    await waitForVisible(result.container);

    return result;
}

describe("Zoomable", () => {
    let userEvent: UserEvent;
    beforeEach(() => {
        userEvent = userEventLib.setup({
            advanceTimers: rs.advanceTimersByTime,
        });
    });

    it("should render zoomed-out (scale != 1) initially", async () => {
        // Arrange and Act
        const {container} = await renderAndWaitForVisible(
            <Zoomable readyToMeasure>
                <span>Some zoomable text</span>
            </Zoomable>,
        );

        // Assert
        expect(container).toMatchInlineSnapshot(`
            <div>
              <span
                style="display: block; width: 100%; transform: scale(0, 0); transform-origin: 0 0; opacity: 1; height: 0px; transition-property: opacity, transform; transition-duration: 300ms; transition-timing-function: ease-out;"
              >
                <span>
                  Some zoomable text
                </span>
              </span>
            </div>
        `);
    });

    it("should toggle to zoomed-in (scale == 1) when clicked", async () => {
        // Arrange
        const {container} = await renderAndWaitForVisible(
            <Zoomable>
                <span>Some zoomable text</span>
            </Zoomable>,
        );

        // Act
        await waitFor(async () => {
            await userEvent.click(screen.getByText("Some zoomable text"));
        });

        // Assert
        expect(container).toMatchInlineSnapshot(`
            <div>
              <span
                style="display: block; width: 100%; transform: scale(1, 1); transform-origin: 0 0; opacity: 1; height: 1px; transition-property: opacity, transform; transition-duration: 300ms; transition-timing-function: ease-out;"
              >
                <span>
                  Some zoomable text
                </span>
              </span>
            </div>
        `);
    });

    it("should toggle back to zoomed-out state when clicked while zoomed in", async () => {
        // Arrange
        const {container} = await renderAndWaitForVisible(
            <Zoomable>
                <span>Some zoomable text</span>
            </Zoomable>,
        );

        await userEvent.click(screen.getByText("Some zoomable text"));
        act(() => rs.runOnlyPendingTimers());

        // Act
        await userEvent.click(screen.getByText("Some zoomable text"));
        act(() => rs.runOnlyPendingTimers());

        // Assert
        expect(container).toMatchInlineSnapshot(`
            <div>
              <span
                style="display: block; width: 100%; transform: scale(0, 0); transform-origin: 0 0; opacity: 1; height: 0px; transition-property: opacity, transform; transition-duration: 300ms; transition-timing-function: ease-out;"
              >
                <span>
                  Some zoomable text
                </span>
              </span>
            </div>
        `);
    });

    it("should use provided computeChildBounds function when zooming", async () => {
        // Arrange
        const computeChildBounds = rs.fn(() => ({width: 1000, height: 1000}));

        // Act
        await renderAndWaitForVisible(
            <Zoomable computeChildBounds={computeChildBounds}>
                <span>Some zoomable text</span>
            </Zoomable>,
        );

        // Assert
        expect(computeChildBounds).toHaveBeenCalled();
    });

    it("should scale if computeChildBounds is larger than root node size", async () => {
        // Arrange
        // We don't use the renderAndWaitForVisible() helper here because we need
        // to mock _after_ initial render but _before_ the measuring stage
        // happens after that render!
        const {container} = render(
            <Zoomable>
                <span>Some zoomable text</span>
            </Zoomable>,
        );

        // Parent node bounds
        // eslint-disable-next-line testing-library/no-node-access, @typescript-eslint/consistent-type-assertions
        const rootNode = container.firstElementChild as HTMLElement;
        mockSize(rootNode, {width: 400, height: 100});

        // Child node bounds
        mockSize(screen.getByText("Some zoomable text"), {
            width: 800,
            height: 200,
        });

        // Act
        // The measure action uses a setState and setTimeout(0)
        act(() => rs.runAllTimers());

        // Assert
        expect(container).toMatchInlineSnapshot(`
            <div>
              <span
                style="display: block; width: 100%; transform: scale(0.4993757802746567, 0.4993757802746567); transform-origin: 0 0; opacity: 1; height: 101px; transition-property: opacity, transform; transition-duration: 300ms; transition-timing-function: ease-out;"
              >
                <span>
                  Some zoomable text
                </span>
              </span>
            </div>
        `);
    });

    it("should not scale if computeChildBounds is smaller than root node size", async () => {
        // Arrange
        const {container} = render(
            <Zoomable>
                <span>Some zoomable text</span>
            </Zoomable>,
        );

        // Parent node bounds
        // eslint-disable-next-line testing-library/no-node-access, @typescript-eslint/consistent-type-assertions
        const rootNode = container.firstElementChild as HTMLElement;
        mockSize(rootNode, {width: 400, height: 100});

        // Child node bounds
        mockSize(screen.getByText("Some zoomable text"), {
            width: 100,
            height: 100,
        });

        // Act
        act(() => rs.runOnlyPendingTimers());

        // Assert
        expect(container).toMatchInlineSnapshot(`
            <div>
              <span
                style="display: block; width: 100%; transform: scale(1, 1); transform-origin: 0 0; opacity: 1; transition-property: opacity, transform; transition-duration: 300ms; transition-timing-function: ease-out;"
              >
                <span>
                  Some zoomable text
                </span>
              </span>
            </div>
        `);
    });

    it("should reset to initial state on window resize", async () => {
        // Arrange
        // Simulate window resize event
        const resizeWindowTo = (width: number, height: number) => {
            const resizeEvent = new Event("resize", {
                bubbles: true,
                cancelable: true,
            });

            window.innerWidth = width;
            window.innerHeight = height;
            window.dispatchEvent(resizeEvent);
        };

        await renderAndWaitForVisible(
            <Zoomable>
                <span>Some zoomable text</span>
            </Zoomable>,
        );

        // Act
        act(() => resizeWindowTo(500, 500));

        // Assert
        // The children are initially displayed with an opacity of 0 to give
        // the component a chance to render and measure. Once that's done, the
        // content becomes visible. So intial state is invisible.
        expect(screen.queryByText("Some zoomable text")).not.toBeVisible();
    });

    it("should not call onClick prop when zoomed out (ie. initial render)", async () => {
        // Arrange
        const onClickHandler = rs.fn();
        await renderAndWaitForVisible(
            <Zoomable>
                <button onClick={onClickHandler}>Some zoomable text</button>
            </Zoomable>,
        );

        // Act
        await userEvent.click(screen.getByText("Some zoomable text"));

        // Assert
        expect(onClickHandler).not.toHaveBeenCalled();
    });

    it("should call onClick prop when zoomed in", async () => {
        // Arrange
        const {rerender} = await renderAndWaitForVisible(
            <Zoomable>
                <span>Some zoomable text</span>
            </Zoomable>,
        );
        await userEvent.click(screen.getByText("Some zoomable text"));

        // Act
        const onClickHandler = rs.fn();
        rerender(
            <Zoomable>
                {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events -- TODO(LEMS-2871): Address a11y error */}
                <span onClick={onClickHandler}>Some zoomable text</span>
            </Zoomable>,
        );
        await userEvent.click(screen.getByText("Some zoomable text"));

        // Assert
        expect(onClickHandler).toHaveBeenCalledTimes(1);
    });

    describe.each([
        ["onTouchStartCapture", fireEvent.touchStart],
        ["onTouchEndCapture", fireEvent.touchEnd],
        ["onTouchCancelCapture", fireEvent.touchCancel],
    ])("propogation of touch event: %s", (propName: string, eventFirer) => {
        it("should not propogate event to children when zoomed out", async () => {
            // Arrange
            const props: Record<string, any> = {};
            props[propName] = rs.fn();

            await renderAndWaitForVisible(
                <Zoomable>
                    <span {...props}>Some zoomable text</span>
                </Zoomable>,
            );

            // Act
            eventFirer(screen.getByText("Some zoomable text"));
            act(() => rs.runOnlyPendingTimers());

            // Assert
            expect(props[propName]).not.toHaveBeenCalled();
        });

        it("should propogate event to children when not zoomed", async () => {
            // Arrange
            const props: Record<string, any> = {};
            props[propName] = rs.fn();

            await renderAndWaitForVisible(
                <Zoomable>
                    <span {...props}>Some zoomable text</span>
                </Zoomable>,
            );

            await userEvent.click(screen.getByText("Some zoomable text"));
            act(() => rs.runOnlyPendingTimers());

            // Act
            eventFirer(screen.getByText("Some zoomable text"));

            // Assert
            expect(props[propName]).toHaveBeenCalled();
        });
    });

    describe("under ancestor CSS zoom (device font scale)", () => {
        // The mobile apps enlarge text by applying CSS `zoom` to <body>.
        // Zoomable must fit content to the zoom-adjusted width, otherwise
        // its fit-to-width scale exactly cancels the font scaling
        // (LEMS-3885).

        const mockBodyZoom = (zoom: string) => {
            const realGetComputedStyle = window.getComputedStyle;
            rs.spyOn(window, "getComputedStyle").mockImplementation(
                (el: Element) => {
                    const style = realGetComputedStyle(el);
                    if (el === document.body) {
                        Object.defineProperty(style, "zoom", {value: zoom});
                    }
                    return style;
                },
            );
        };

        it("scales to the zoom-adjusted width when the child overflows it", () => {
            // Arrange
            mockBodyZoom("1.5");
            const {container} = render(
                <Zoomable>
                    <span>Some zoomable text</span>
                </Zoomable>,
            );

            // eslint-disable-next-line testing-library/no-node-access, @typescript-eslint/consistent-type-assertions
            const rootNode = container.firstElementChild as HTMLElement;
            mockSize(rootNode, {width: 400, height: 100});
            mockSize(screen.getByText("Some zoomable text"), {
                width: 800,
                height: 200,
            });

            // Act
            act(() => rs.runAllTimers());

            // Assert
            // scale = (400 * 1.5) / 801, instead of 400 / 801 unzoomed
            const scale = 600 / 801;
            expect(rootNode.style.transform).toBe(`scale(${scale}, ${scale})`);
            expect(rootNode.style.height).toBe(`${Math.ceil(scale * 201)}px`);
        });

        it("does not scale down when the child fits the zoom-adjusted width", () => {
            // Arrange
            mockBodyZoom("1.5");
            const {container} = render(
                <Zoomable>
                    <span>Some zoomable text</span>
                </Zoomable>,
            );

            // eslint-disable-next-line testing-library/no-node-access, @typescript-eslint/consistent-type-assertions
            const rootNode = container.firstElementChild as HTMLElement;
            mockSize(rootNode, {width: 400, height: 100});
            mockSize(screen.getByText("Some zoomable text"), {
                width: 500,
                height: 200,
            });

            // Act
            act(() => rs.runAllTimers());

            // Assert
            expect(rootNode.style.transform).toBe("scale(1, 1)");
        });
    });

    describe("child node mutations", () => {
        let computeChildBounds;
        let componentContainer;

        beforeEach(() => {
            // Arrange
            const sizes = [
                // First render
                {width: 100, height: 100},
                // Post-mutation render
                {width: 1000, height: 1000},
            ];
            computeChildBounds = rs.fn(() => sizes.shift());

            // eslint-disable-next-line testing-library/no-render-in-lifecycle
            const {container} = render(
                <Zoomable computeChildBounds={computeChildBounds}>
                    <span>Some zoomable text</span>
                </Zoomable>,
            );
            componentContainer = container;

            // eslint-disable-next-line testing-library/no-node-access, @typescript-eslint/consistent-type-assertions
            const rootNode = container.firstElementChild as HTMLElement;
            mockSize(rootNode, {width: 200, height: 200});

            act(() => rs.runOnlyPendingTimers());
        });

        // A helper function that uses RTL to wait until the given styling has
        // been applied to the zoomable container element. Zoomable uses
        // setState() internally and when Perseus was ported to React 18, this
        // was the only reliable way to wait until the setState() re-renders
        // had completed.
        async function waitForStyle(style: Partial<CSSStyleDeclaration>) {
            await waitFor(() => {
                // eslint-disable-next-line testing-library/no-node-access
                expect(componentContainer.firstChild.style).toMatchObject(
                    style,
                );
            });
        }

        it("should update measurements", async () => {
            // Act
            screen.getByText("Some zoomable text").innerHTML =
                "Some more zoomable text";
            await waitForStyle({height: "1001px"});

            // Assert
            expect(computeChildBounds).toHaveBeenCalledTimes(2);
            expect(componentContainer).toMatchInlineSnapshot(`
                <div>
                  <span
                    style="display: block; width: 100%; transform: scale(1, 1); transform-origin: 0 0; opacity: 1; transition-property: opacity, transform; transition-duration: 300ms; transition-timing-function: ease-out; height: 1001px;"
                  >
                    <span>
                      Some more zoomable text
                    </span>
                  </span>
                </div>
            `);
        });

        it("should remain zoomed", async () => {
            // Arrange

            // Act
            screen.getByText("Some zoomable text").innerHTML =
                "Some more zoomable text";
            await waitForStyle({height: "1001px"});

            // Assert
            expect(computeChildBounds).toHaveBeenCalledTimes(2);
            expect(componentContainer).toMatchInlineSnapshot(`
                <div>
                  <span
                    style="display: block; width: 100%; transform: scale(1, 1); transform-origin: 0 0; opacity: 1; transition-property: opacity, transform; transition-duration: 300ms; transition-timing-function: ease-out; height: 1001px;"
                  >
                    <span>
                      Some more zoomable text
                    </span>
                  </span>
                </div>
            `);
        });

        it("should remain unzoomed", async () => {
            // Arrange
            // We default to "zoomed", so this "unzooms"
            await userEvent.click(screen.getByText("Some zoomable text"));
            act(() => rs.runOnlyPendingTimers());

            // Act
            screen.getByText("Some zoomable text").innerHTML =
                "Some more zoomable text";
            await waitForStyle({
                height: "200px",
                transform: "scale(0.1998001998001998, 0.1998001998001998)",
            });

            // Assert
            expect(computeChildBounds).toHaveBeenCalledTimes(2);
            expect(componentContainer).toMatchInlineSnapshot(`
                <div>
                  <span
                    style="display: block; width: 100%; transform: scale(0.1998001998001998, 0.1998001998001998); transform-origin: 0 0; opacity: 1; transition-property: opacity, transform; transition-duration: 300ms; transition-timing-function: ease-out; height: 200px;"
                  >
                    <span>
                      Some more zoomable text
                    </span>
                  </span>
                </div>
            `);
        });
    });

    describe("asset loading status", () => {
        // Zoomable measures and scales its content over several asynchronous
        // passes, so it reports to the AssetContext to keep the renderers from
        // announcing they're done rendering too early.

        const renderWithAssetContext = (
            component: React.ReactElement,
        ): {setAssetStatus: Mock; container: HTMLElement} => {
            const setAssetStatus = rs.fn();
            const {container} = render(
                <AssetContext.Provider
                    value={{assetStatuses: {}, setAssetStatus}}
                >
                    {component}
                </AssetContext.Provider>,
            );
            return {setAssetStatus, container};
        };

        const settledKeys = (setAssetStatus: Mock): Array<string> =>
            setAssetStatus.mock.calls
                .filter(([, loaded]) => loaded)
                .map(([assetKey]) => assetKey);

        it("registers as unsettled before it has been measured", () => {
            // Arrange, Act
            const {setAssetStatus} = renderWithAssetContext(
                <Zoomable>
                    <span>Some zoomable text</span>
                </Zoomable>,
            );

            // Assert
            expect(setAssetStatus).toHaveBeenCalledTimes(1);
            expect(setAssetStatus).toHaveBeenCalledWith(
                expect.stringMatching(/^zoomable-\d+$/),
                false,
            );
        });

        it("reports settled once the entrance animation has finished", () => {
            // Arrange
            const {setAssetStatus} = renderWithAssetContext(
                <Zoomable>
                    <span>Some zoomable text</span>
                </Zoomable>,
            );
            const [assetKey] = setAssetStatus.mock.calls[0];

            // Act
            // Two passes: the first lets React render with the content visible,
            // which is what starts the entrance animation timer. The second
            // runs that timer.
            act(() => rs.runAllTimers());
            act(() => rs.runAllTimers());

            // Assert
            expect(setAssetStatus).toHaveBeenCalledWith(assetKey, true);
        });

        it("does not report settled while the entrance animation is running", () => {
            // Arrange
            const {setAssetStatus} = renderWithAssetContext(
                <Zoomable>
                    <span>Some zoomable text</span>
                </Zoomable>,
            );

            // Act
            // Enough time for measuring to complete and the content to become
            // visible, but not for the 300ms entrance animation to finish.
            act(() => rs.advanceTimersByTime(299));

            // Assert
            expect(settledKeys(setAssetStatus)).toHaveLength(0);
        });

        it("reports settled as soon as content is visible when the entrance animation is disabled", () => {
            // Arrange
            const {setAssetStatus} = renderWithAssetContext(
                <Zoomable disableEntranceAnimation={true}>
                    <span>Some zoomable text</span>
                </Zoomable>,
            );
            const [assetKey] = setAssetStatus.mock.calls[0];

            // Act
            // Zoomables initial render without an entrance animation takes a
            // few clock ticks to settle. We want to wait long enough for these
            // initial passes to complete and the content to become visible, but
            // nowhere near the 300ms entrance animation. The second pass runs
            // the settle timer that becoming visible schedules.
            act(() => rs.advanceTimersByTime(10));
            act(() => rs.advanceTimersByTime(10));

            // Assert
            expect(setAssetStatus).toHaveBeenCalledWith(assetKey, true);
        });

        it("reports settled when the content fits and doesn't need scaling", () => {
            // Arrange
            const setAssetStatus = rs.fn();
            const {container} = render(
                <AssetContext.Provider
                    value={{assetStatuses: {}, setAssetStatus}}
                >
                    <Zoomable>
                        <span>Some zoomable text</span>
                    </Zoomable>
                </AssetContext.Provider>,
            );
            // eslint-disable-next-line testing-library/no-node-access, @typescript-eslint/consistent-type-assertions
            mockSize(container.firstElementChild as HTMLElement, {
                width: 400,
                height: 100,
            });
            mockSize(screen.getByText("Some zoomable text"), {
                width: 100,
                height: 100,
            });
            const [assetKey] = setAssetStatus.mock.calls[0];

            // Act
            // Two passes: the first makes the content visible, the second runs
            // the settle timer that scheduled.
            act(() => rs.runAllTimers());
            act(() => rs.runAllTimers());

            // Assert
            expect(setAssetStatus).toHaveBeenCalledWith(assetKey, true);
        });

        it("stays settled after a window resize forces a re-measure", () => {
            // Arrange
            const {setAssetStatus} = renderWithAssetContext(
                <Zoomable>
                    <span>Some zoomable text</span>
                </Zoomable>,
            );
            const [assetKey] = setAssetStatus.mock.calls[0];
            act(() => rs.runAllTimers());

            // Act
            act(() => window.dispatchEvent(new Event("resize")));
            act(() => rs.runAllTimers());

            // Assert - we went from not-loaded to loaded and stayed that way.
            expect(setAssetStatus.mock.calls).toEqual([
                [assetKey, false], // not loaded
                [assetKey, true], // loaded
            ]);
        });

        it("gives each instance its own asset key", () => {
            // Arrange, Act
            const {setAssetStatus} = renderWithAssetContext(
                <>
                    <Zoomable>
                        <span>First zoomable text</span>
                    </Zoomable>
                    <Zoomable>
                        <span>Second zoomable text</span>
                    </Zoomable>
                </>,
            );

            // Assert
            const [[firstKey], [secondKey]] = setAssetStatus.mock.calls;
            expect(firstKey).not.toEqual(secondKey);
        });
    });
});
