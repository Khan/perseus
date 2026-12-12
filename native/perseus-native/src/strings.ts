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
    yourAnswerLabel: "Your answer:",
    integerExample: "an integer (like $-3$ or $45$)",
    properExample: "a proper fraction (like $1/3$ or $12/13$)",
    simplifiedProperExample:
        "a simplified proper fraction (like $1/2$ or $3/4$)",
    improperExample: "an improper fraction (like $3/2$ or $17/15$)",
    simplifiedImproperExample:
        "a simplified improper fraction (like $5/4$ or $9/8$)",
    mixedExample: "a mixed number (like $1\\ 3/4$ or $2\\ 5/6$)",
    decimalExample: "an exact decimal (like $-0.85$ or $3.14$)",
    percentExample: "a percent (like $6\\%$ or $12.34\\%$)",
    piExample: "a multiple of pi (like $2/3\\ \\text{pi}$ or $5\\ \\text{pi}$)",
    yourAnswer: "**Your answer should be** ",
    yourAnswerCanBe: "**Your answer can be** ",
    imageExploreButton: "Explore image",
    imageExploreButtonAriaLabel: "Explore image and description",
    imageDescriptionLabel: "Description",
    tapSingle: "Tap each dot on the image to select an answer.",
    tapMultiple: "Tap each dot on the image to select all answers that apply.",
    choices: "Choices:",
    correctExcited: "Correct!",
    hideAnswersToggleLabel: "Hide answer choices",
    selectAnAnswer: "Select an answer",
    definitionIdentifier: (word: string) => `Definition of: ${word}`,
} as const;
