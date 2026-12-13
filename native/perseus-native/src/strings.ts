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
    check: "Check",
    keepTrying: "Keep trying",
    nextQuestion: "Next question",
    explain: "Explain",
    hideExplanation: "Hide explanation",
    invalidMessagePrefix: "We couldn't check your answer.",
    defaultInvalidMessage:
        "It looks like you left something blank or " +
        "entered in an invalid answer.",
    videoWrapper: "Khan Academy video wrapper",
    switchDirection: "Switch direction",
    circleOpen: "Make circle open",
    circleFilled: "Make circle filled",
    numDivisions: "Number of divisions:",
    divisions: (divRangeString: string) =>
        "Please make sure the number of divisions is in the range " +
        `${divRangeString}.`,
    // Not on the web, whose graph moves points with the arrow keys.
    moveUp: "Move up",
    moveDown: "Move down",
    moveLeft: "Move left",
    moveRight: "Move right",
    removePoint: "Remove Point",
    // Not on the web, whose instructions are for a keyboard.
    srGraphInstructions:
        "Select an interactive element in the graph, then use its actions " +
        "to move it.",
    srAngleInteractiveElements: ({
        vertexX,
        vertexY,
        startingSideX,
        startingSideY,
        endingSideX,
        endingSideY,
    }: {
        vertexX: string;
        vertexY: string;
        startingSideX: string;
        startingSideY: string;
        endingSideX: string;
        endingSideY: string;
    }) =>
        `An angle formed by 3 points. The vertex is at ${vertexX} comma ` +
        `${vertexY}. The starting side point is at ${startingSideX} comma ` +
        `${startingSideY}. The ending side point is at ${endingSideX} ` +
        `comma ${endingSideY}.`,
    srAbsoluteValueInteractiveElements: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        slope,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        slope: string;
    }) =>
        `Absolute value graph with vertex point at ${point1X} comma ` +
        `${point1Y}, arm point at ${point2X} comma ${point2Y} and slope of ` +
        `${slope}.`,
    closePolygon: "Close shape",
    graphNotSupported: "This kind of graph can't be shown here yet.",
    numberLinePoint: "Point on the number line",
    blankLabel: (num: number) => `Blank ${num}`,
    moveToTarget: (target: string) => `Move to ${target}`,
    clear: "Clear",
    choicesBank: "Choices",
    movedToTarget: (tile: string, target: string) =>
        `${tile} moved to ${target}.`,
    returnedToChoices: (tile: string) => `${tile} returned to Choices.`,
    sorterTooManyCards: "This sorter has too many cards to show.",
    definitionIdentifier: (word: string) => `Definition of: ${word}`,
} as const;

/**
 * What perseus-score's error codes say to the user, as web Perseus's
 * `mapErrorToString` has it. A code that isn't here shows as it is.
 */
const ERROR_MESSAGES: Record<string, string> = {
    APPROXIMATED_PI_ERROR:
        "Your answer is close, but you may have approximated pi. Enter " +
        "your answer as a multiple of pi, like <code>12\\ \\text{pi}</code> " +
        "or <code>2/3\\ \\text{pi}</code>",
    CHOOSE_CORRECT_NUM_ERROR: "Please choose the correct number of answers.",
    EMPTY_RESPONSE_ERROR:
        "There are still more parts of this question to answer.",
    EXTRA_SYMBOLS_ERROR:
        "We could not understand your answer. Please check your answer " +
        "for extra text or symbols.",
    FILL_ALL_CELLS_ERROR: "Make sure you fill in all cells in the matrix.",
    INVALID_CHOICE_SELECTION: "Invalid choice selection",
    INVALID_SELECTION_ERROR: "Select an answer for every row.",
    MISSING_PERCENT_ERROR:
        "Your answer is almost correct, but it is missing a " +
        "<code>\\%</code> at the end.",
    MULTIPLICATION_SIGN_ERROR:
        "I'm a computer. I only understand multiplication if you use an " +
        "asterisk (*) as the multiplication sign.",
    NEEDS_TO_BE_SIMPLIFIED_ERROR:
        "Your answer is almost correct, but it needs to be simplified.",
    NOT_NONE_ABOVE_ERROR:
        "'None of the above' may not be selected when other answers are " +
        "selected.",
    USER_INPUT_EMPTY: "Your answer is empty.",
    USER_INPUT_TOO_LONG: "Please shorten your response.",
    WRONG_CASE_ERROR:
        "Your answer includes use of a variable with the wrong case.",
    WRONG_LETTER_ERROR: "Your answer includes a wrong variable letter.",
};

export function errorMessage(code: string): string {
    return ERROR_MESSAGES[code] ?? code;
}
