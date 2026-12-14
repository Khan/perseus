import {getSorterMaxHorizontalCards} from "@khanacademy/perseus-core";

import type {PerseusSorterWidgetOptions} from "@khanacademy/perseus-core";

export type TimelineLayout = "single-row" | "vertical";

export function getTimelineLayout({
    count,
    layout,
}: {
    count: number;
    layout: PerseusSorterWidgetOptions["layout"];
}): TimelineLayout {
    if (
        layout === "vertical" ||
        count > getSorterMaxHorizontalCards("timeline")
    ) {
        return "vertical";
    }
    return "single-row";
}
