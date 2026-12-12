import type {getCategorizerPublicWidgetOptions} from "./categorizer/categorizer-util";
import type {getCSProgramPublicWidgetOptions} from "./cs-program/cs-program-util";
import type {getDropdownPublicWidgetOptions} from "./dropdown/dropdown-util";
import type {getExpressionPublicWidgetOptions} from "./expression/expression-util";
import type {getFillInTheBlankPublicWidgetOptions} from "./fill-in-the-blank/fill-in-the-blank-util";
import type {getFreeResponsePublicWidgetOptions} from "./free-response/free-response-util";
import type {getGrapherPublicWidgetOptions} from "./grapher/grapher-util";
import type {getGroupPublicWidgetOptions} from "./group/group-util";
import type {getIFramePublicWidgetOptions} from "./iframe/iframe-util";
import type {getInputNumberPublicWidgetOptions} from "./input-number/input-number-util";
import type {getInteractiveGraphPublicWidgetOptions} from "./interactive-graph/interactive-graph-util";
import type {getLabelImagePublicWidgetOptions} from "./label-image/label-image-util";
import type {getMatcherPublicWidgetOptions} from "./matcher/matcher-util";
import type {getMatrixPublicWidgetOptions} from "./matrix/matrix-util";
import type {getNumberLinePublicWidgetOptions} from "./number-line/number-line-util";
import type {getNumericInputPublicWidgetOptions} from "./numeric-input/numeric-input-util";
import type {getOrdererPublicWidgetOptions} from "./orderer/orderer-util";
import type {getPlotterPublicWidgetOptions} from "./plotter/plotter-util";
import type {getRadioPublicWidgetOptions} from "./radio/radio-util";
import type {getSorterPublicWidgetOptions} from "./sorter/sorter-util";
import type {getTablePublicWidgetOptions} from "./table/table-util";
import type {Alignment, Version} from "../data-schema";

export type WidgetOptionsUpgradeMap = {
    // OldProps => NewProps,
    [targetMajorVersion: string]: (arg1: any) => any;
};

/**
 * A union type of all the functions that provide public widget options.
 *
 * TODO(LEMS-2870): figure out how to make this generic so we don't need to be
 * so reliant on a set group of widgets
 */
export type PublicWidgetOptionsFunction =
    | typeof getCategorizerPublicWidgetOptions
    | typeof getCSProgramPublicWidgetOptions
    | typeof getDropdownPublicWidgetOptions
    | typeof getExpressionPublicWidgetOptions
    | typeof getFillInTheBlankPublicWidgetOptions
    | typeof getFreeResponsePublicWidgetOptions
    | typeof getGrapherPublicWidgetOptions
    | typeof getGroupPublicWidgetOptions
    | typeof getIFramePublicWidgetOptions
    | typeof getInputNumberPublicWidgetOptions
    | typeof getInteractiveGraphPublicWidgetOptions
    | typeof getLabelImagePublicWidgetOptions
    | typeof getMatcherPublicWidgetOptions
    | typeof getMatrixPublicWidgetOptions
    | typeof getNumberLinePublicWidgetOptions
    | typeof getNumericInputPublicWidgetOptions
    | typeof getOrdererPublicWidgetOptions
    | typeof getPlotterPublicWidgetOptions
    | typeof getRadioPublicWidgetOptions
    | typeof getSorterPublicWidgetOptions
    | typeof getTablePublicWidgetOptions;

export type SupportedAlignments = [defaultAlignment: Alignment, ...Alignment[]];

export type WidgetLogic<TWidgetOptions, TPublicWidgetOptions = never> = {
    name: string;
    /**
     * The widget version. Any time the _major_ version changes, the widget
     * should provide a new entry in the widget parser to migrate from the
     * older version to the current (new) version.
     *
     * The minor version is not used.
     *
     * This key defaults to `{major: 0, minor: 0}` if not provided.
     */
    version?: Version;
    defaultWidgetOptions: TWidgetOptions;
    /**
     * The set of alignments this widget supports. The first alignment listed
     * is the default.
     */
    supportedAlignments?: SupportedAlignments;
    accessible?: boolean | ((options: TWidgetOptions) => boolean);
    traverseChildWidgets?: (props: any, traverseRenderer: any) => any;

    /**
     * A function that provides a public version of the widget options that can
     * be shared with the client.
     */
    getPublicWidgetOptions?: (options: TWidgetOptions) => TPublicWidgetOptions;

    /**
     * The user input a widget starts with, before the learner interacts with
     * it. Some widgets use it to store their shuffled state, which is why
     * it's given the problem number (the shuffle's seed).
     *
     * It's given the public widget options when there are some, since it
     * runs on the client.
     */
    getStartUserInput?: (
        options: [TPublicWidgetOptions] extends [never]
            ? TWidgetOptions
            : TPublicWidgetOptions,
        problemNum: number,
    ) => unknown;

    /**
     * The correct user input for a widget, used as the start state of static
     * widgets (which show the answer and can't be changed).
     */
    getCorrectUserInput?: (options: TWidgetOptions) => unknown;
};
