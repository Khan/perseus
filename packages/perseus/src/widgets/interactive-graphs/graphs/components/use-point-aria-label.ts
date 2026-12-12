import {buildPointAriaLabel} from "@khanacademy/perseus-graph-logic";

import {usePerseusI18n} from "../../../../components/i18n-context";

import type {vec} from "@khanacademy/perseus-graph-logic";

/**
 * Hook that returns a point aria-label builder bound to the current locale
 * and the given `pointLabels`. Returns `undefined` for points without a
 * custom label so callers can fall back to default labels.
 */
export function usePointAriaLabel(
    pointLabels: ReadonlyArray<string> | undefined,
) {
    const {strings, locale} = usePerseusI18n();
    return (index: number, point: vec.Vector2) =>
        buildPointAriaLabel(pointLabels, index, point, strings, locale);
}
