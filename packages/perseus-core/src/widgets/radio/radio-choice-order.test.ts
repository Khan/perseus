import {getRadioChoiceDisplayOrder} from "./radio-choice-order";

const reversedPairs = [
    ["False", "True"],
    ["No", "Yes"],
] as const;

function choicesWith(contents: ReadonlyArray<string>) {
    return contents.map((content, i) => ({content, id: `choice-${i}`}));
}

describe("getRadioChoiceDisplayOrder", () => {
    it("keeps the authored order when randomize is off", () => {
        // Arrange
        const choices = choicesWith(["a", "b", "c", "d"]);

        // Act
        const result = getRadioChoiceDisplayOrder(
            choices,
            false,
            7,
            reversedPairs,
        );

        // Assert
        expect(result.map((c) => c.id)).toEqual([
            "choice-0",
            "choice-1",
            "choice-2",
            "choice-3",
        ]);
    });

    it("returns the same order for the same seed", () => {
        // Arrange
        const choices = choicesWith(["a", "b", "c", "d", "e"]);

        // Act
        const first = getRadioChoiceDisplayOrder(
            choices,
            true,
            3,
            reversedPairs,
        );
        const second = getRadioChoiceDisplayOrder(
            choices,
            true,
            3,
            reversedPairs,
        );

        // Assert
        expect(first).toEqual(second);
    });

    it("puts a reversed pair like False, True in order", () => {
        // Arrange
        const choices = choicesWith(["False", "True"]);

        // Act
        const result = getRadioChoiceDisplayOrder(
            choices,
            false,
            0,
            reversedPairs,
        );

        // Assert
        expect(result.map((c) => c.content)).toEqual(["True", "False"]);
    });

    it("moves None of the above to the end", () => {
        // Arrange
        const choices = [
            {content: "", id: "nota", isNoneOfTheAbove: true},
            ...choicesWith(["a", "b"]),
        ];

        // Act
        const result = getRadioChoiceDisplayOrder(
            choices,
            false,
            0,
            reversedPairs,
        );

        // Assert
        expect(result.map((c) => c.id)).toEqual([
            "choice-0",
            "choice-1",
            "nota",
        ]);
    });

    it("records each choice's original index and correctness", () => {
        // Arrange
        const choices = [{content: "a", id: "a", correct: true}];

        // Act
        const [result] = getRadioChoiceDisplayOrder(
            choices,
            false,
            0,
            reversedPairs,
        );

        // Assert
        expect(result).toMatchObject({originalIndex: 0, correct: true});
    });
});
