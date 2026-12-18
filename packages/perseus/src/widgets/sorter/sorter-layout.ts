import {
    getSorterMaxHorizontalCards,
    SORTER_TIMELINE_MAX_SINGLE_ROW_CARDS,
} from "@khanacademy/perseus-core";

import type {PerseusSorterWidgetOptions} from "@khanacademy/perseus-core";

export type SorterLayout = "single-row" | "staggered" | "vertical";

export function getSorterLayout({
    variant,
    layout,
    count,
    isNarrow,
}: {
    variant: PerseusSorterWidgetOptions["variant"];
    layout: PerseusSorterWidgetOptions["layout"];
    count: number;
    isNarrow: boolean;
}): SorterLayout {
    if (
        layout === "vertical" ||
        count > getSorterMaxHorizontalCards(variant) ||
        isNarrow
    ) {
        return "vertical";
    }
    if (
        variant === "timeline" &&
        count > SORTER_TIMELINE_MAX_SINGLE_ROW_CARDS
    ) {
        return "staggered";
    }
    return "single-row";
}
