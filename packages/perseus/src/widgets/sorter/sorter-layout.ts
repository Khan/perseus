import {
    getSorterMaxHorizontalCards,
    SORTER_SCALE_MAX_HORIZONTAL_CARDS,
    SORTER_TIMELINE_MAX_SINGLE_ROW_CARDS,
} from "@khanacademy/perseus-core";

import type {PerseusSorterWidgetOptions} from "@khanacademy/perseus-core";

export type SorterLayout = "single-row" | "staggered" | "vertical";

export const TIMELINE_MIN_BLANK_WIDTH = 112;
export const TIMELINE_GAP = 16;

export function getSingleRowMinWidth(count: number): number {
    if (count > SORTER_TIMELINE_MAX_SINGLE_ROW_CARDS) {
        return Infinity;
    }
    return count * TIMELINE_MIN_BLANK_WIDTH + (count - 1) * TIMELINE_GAP;
}

export function getStaggeredMinWidth(count: number): number {
    const trackWidth = (TIMELINE_MIN_BLANK_WIDTH - TIMELINE_GAP) / 2;
    return (count + 1) * trackWidth + count * TIMELINE_GAP;
}

export function getScaleLayout({
    layout,
    count,
    isNarrow,
}: {
    layout: PerseusSorterWidgetOptions["layout"];
    count: number;
    isNarrow: boolean;
}): SorterLayout {
    if (
        layout === "vertical" ||
        count > SORTER_SCALE_MAX_HORIZONTAL_CARDS ||
        isNarrow
    ) {
        return "vertical";
    }
    return "single-row";
}

export function getTimelineLayout({
    layout,
    count,
    fitsSingleRow,
    fitsStaggered,
}: {
    layout: PerseusSorterWidgetOptions["layout"];
    count: number;
    fitsSingleRow: boolean;
    fitsStaggered: boolean;
}): SorterLayout {
    if (
        layout === "vertical" ||
        count > getSorterMaxHorizontalCards("timeline") ||
        !fitsStaggered
    ) {
        return "vertical";
    }
    if (count > SORTER_TIMELINE_MAX_SINGLE_ROW_CARDS || !fitsSingleRow) {
        return "staggered";
    }
    return "single-row";
}
