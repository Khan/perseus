import {
    getSorterMaxHorizontalCards,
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

type SorterLayoutInput = {
    layout: PerseusSorterWidgetOptions["layout"];
    count: number;
} & (
    | {variant: "scale"; isNarrow: boolean}
    | {variant: "timeline"; fitsSingleRow: boolean; fitsStaggered: boolean}
);

export function getSorterLayout(input: SorterLayoutInput): SorterLayout {
    const {variant, layout, count} = input;

    if (layout === "vertical" || count > getSorterMaxHorizontalCards(variant)) {
        return "vertical";
    }

    if (input.variant === "scale") {
        return input.isNarrow ? "vertical" : "single-row";
    }

    if (!input.fitsStaggered) {
        return "vertical";
    }
    if (count > SORTER_TIMELINE_MAX_SINGLE_ROW_CARDS || !input.fitsSingleRow) {
        return "staggered";
    }
    return "single-row";
}
