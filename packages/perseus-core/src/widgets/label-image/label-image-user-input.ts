import type {LabelImagePublicWidgetOptions} from "./label-image-util";
import type {PerseusLabelImageWidgetOptions} from "../../data-schema";
import type {PerseusLabelImageUserInput} from "../../validation.types";

export function getLabelImageStartUserInput(
    options: LabelImagePublicWidgetOptions,
): PerseusLabelImageUserInput {
    return {
        markers: options.markers.map((m) => ({
            label: m.label,
        })),
    };
}

export function getLabelImageCorrectUserInput(
    options: PerseusLabelImageWidgetOptions,
): PerseusLabelImageUserInput {
    return {
        markers: options.markers.map((marker) => ({
            label: marker.label,
            selected: marker.answers,
        })),
    };
}
