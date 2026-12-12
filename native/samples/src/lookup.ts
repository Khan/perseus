import {sampleItems} from "./sample-items";

import type {SampleItem} from "./types";

/** The sample item with the given id, or undefined. */
export function getSampleItem(id: string): SampleItem | undefined {
    return sampleItems.find((sample) => sample.id === id);
}

/** The sample items grouped by widget, in the order the plan builds them. */
export const sampleGroups: ReadonlyArray<{
    group: string;
    items: ReadonlyArray<SampleItem>;
}> = sampleItems.reduce<Array<{group: string; items: SampleItem[]}>>(
    (groups, sample) => {
        const existing = groups.find((g) => g.group === sample.group);
        if (existing) {
            existing.items.push(sample);
        } else {
            groups.push({group: sample.group, items: [sample]});
        }
        return groups;
    },
    [],
);
