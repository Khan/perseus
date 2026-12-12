/**
 * The English strings Perseus Native shows, copied from web Perseus's
 * `strings.ts`. Translation comes later: the host app will pass these in.
 */
export const strings = {
    false: "False",
    true: "True",
    no: "No",
    yes: "Yes",
    noneOfTheAbove: "None of the above",
    chooseNumAnswers: (numCorrect: number) => `Choose ${numCorrect} answers:`,
    chooseAllAnswers: "Choose all answers that apply:",
    chooseOneAnswer: "Choose 1 answer:",
    choice: (letter: string) => `Choice ${letter}`,
    correct: "Correct",
    incorrect: "Incorrect",
    notSelected: "not selected",
    choicesSelected: (num: number) =>
        num === 1 ? `${num} choice selected` : `${num} choices selected`,
    letters: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z",
} as const;
