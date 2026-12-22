import {ItemExtras, type PerseusAnswerArea} from "../data-schema";

export default function getDefaultAnswerArea(): PerseusAnswerArea {
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    return {
        ...ItemExtras.reduce((acc, curr) => ({...acc, [curr]: false}), {}),
        calculatorVariant: undefined,
    } as PerseusAnswerArea;
}
