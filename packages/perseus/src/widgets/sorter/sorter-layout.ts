import {getSorterMaxHorizontalCards} from "@khanacademy/perseus-core";

import type {PerseusSorterWidgetOptions} from "@khanacademy/perseus-core";

export type SorterLayout = "single-row" | "vertical";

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
    return "single-row";
}
