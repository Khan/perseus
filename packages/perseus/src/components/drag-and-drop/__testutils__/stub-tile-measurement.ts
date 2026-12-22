import {rs} from "@rstest/core";
import {act} from "@testing-library/react";

type TileMeasurementStub = {
    /**
     * Reports the measurer's tile column at the given border-box width,
     * as the browser does when the column resizes.
     */
    reportTileWidth: (inlineSize: number) => void;
    /** Whether any TileWidthMeasurer is still watching its column. */
    isObserving: () => boolean;
};

/**
 * Replaces ResizeObserver so a test can report TileWidthMeasurer's width.
 *
 * jsdom has no layout, so it never fires ResizeObserver callbacks. Only
 * observers watching the measurer's column (its aria-hidden element) are
 * tracked, so dnd-kit's own observers never fire.
 *
 * The stub is undone after each test, like any `rs.spyOn`.
 */
export function stubTileMeasurement(): TileMeasurementStub {
    const columnObservers: Array<{
        fire: (inlineSize: number) => void;
        isConnected: () => boolean;
    }> = [];

    rs.spyOn(window, "ResizeObserver").mockImplementation(function (
        callback: ResizeObserverCallback,
    ) {
        let connected = true;
        const observer: ResizeObserver = {
            observe(target) {
                if (target.getAttribute("aria-hidden") !== "true") {
                    return;
                }
                columnObservers.push({
                    fire(inlineSize) {
                        const entry = {
                            borderBoxSize: [{inlineSize, blockSize: 0}],
                        };
                        // The measurer reads only borderBoxSize; jsdom
                        // cannot build a real entry.
                        // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
                        const real = entry as unknown as ResizeObserverEntry;
                        callback([real], observer);
                    },
                    isConnected: () => connected,
                });
            },
            unobserve() {},
            disconnect() {
                connected = false;
            },
        };
        return observer;
    });

    function liveObservers() {
        return columnObservers.filter((observer) => observer.isConnected());
    }

    return {
        reportTileWidth(inlineSize) {
            act(() => {
                liveObservers().forEach((observer) =>
                    observer.fire(inlineSize),
                );
            });
        },
        isObserving: () => liveObservers().length > 0,
    };
}
