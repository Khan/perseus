import type {
    PerseusLabelImageUserInput,
    PerseusLabelImageWidgetOptions,
} from "@khanacademy/perseus-core";

/**
 * Sets the answers chosen for one marker, as the web widget does: listed
 * in the order of the choices, and left out when there are none.
 */
export function setMarkerAnswers(
    input: PerseusLabelImageUserInput,
    options: PerseusLabelImageWidgetOptions,
    markerIndex: number,
    answers: ReadonlyArray<string>,
): PerseusLabelImageUserInput {
    const marker = options.markers[markerIndex];
    if (marker == null) {
        throw new Error(`No label image marker ${markerIndex}`);
    }
    const selected = options.choices.filter((choice) =>
        answers.includes(choice),
    );
    return {
        markers: input.markers.map((current, i) =>
            i === markerIndex
                ? selected.length > 0
                    ? {label: marker.label, selected}
                    : {label: marker.label}
                : current,
        ),
    };
}

/**
 * The answers chosen for a marker after tapping a choice: a single-answer
 * widget replaces the answer, and a tap on a chosen answer removes it.
 */
export function toggleMarkerAnswer(
    selected: ReadonlyArray<string>,
    choice: string,
    multipleAnswers: boolean,
): ReadonlyArray<string> {
    if (selected.includes(choice)) {
        return selected.filter((answer) => answer !== choice);
    }
    return multipleAnswers ? [...selected, choice] : [choice];
}
