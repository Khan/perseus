export type {PerseusAnalyticsEvent, AnalyticsEventHandlerFn} from "./analytics";
/** @hidden */
export type {
    RendererInterface,
    MarkerType,
    InteractiveMarkerType,
    Relationship,
    RecursiveReadonly,
} from "./types";
export type {KeypadKey} from "./keypad";
/** @hidden */
export type {
    KeypadConfiguration,
    KeypadContextRendererInterface,
} from "./keypad";
export type {ErrorKind} from "./error/errors";
/** @hidden */
export {default as ErrorCodes, type ErrorCode} from "./error-codes";

export {isCorrect} from "./utils/is-correct";
export {
    isBoldTableCell,
    isEmptyTableCell,
    tableHasRowHeaders,
} from "./utils/table-row-headers";
/** @hidden */
export type {FunctionTypeMappingKeys} from "./utils/grapher-util";
/** @hidden */
export type {Coords} from "./utils/grapher-types";
export type * from "./validation.types";

/** @hidden */
export {default as getMatrixSize} from "./utils/get-matrix-size";
/** @hidden */
export {default as getDecimalSeparator} from "./utils/get-decimal-separator";
/** @hidden */
export {getDivideSymbol} from "./utils/get-divide-symbol";
/** @hidden */
export {getDivideSymbolForTex} from "./utils/get-divide-symbol";
/** @hidden */
export {approximateEqual, approximateDeepEqual} from "./utils/equality";
export {addWidget, getWidgetIdsFromContent} from "./utils/widget-id-utils";
/** @hidden */
export {getWidgetIdsFromContentByType} from "./utils/widget-id-utils";

/** @hidden */
export {default as deepClone} from "./utils/deep-clone";
/** @hidden */
export * as GrapherUtil from "./utils/grapher-util";
export {
    generateTestPerseusItem,
    generateTestPerseusRenderer,
} from "./utils/test-utils";
export {itemHasRationales} from "./utils/item-has-rationales";
/** @hidden */
export {itemHasHints} from "./utils/item-has-hints";
/** @hidden */
export {makeSafeUrl} from "./utils/make-safe-url";
export {
    removeOrphanedWidgetsFromPerseusItem,
    removeOrphanedWidgetsFromPerseusRenderer,
} from "./utils/remove-orphaned-widgets";

export {
    parseAndMigratePerseusItem,
    parseAndMigratePerseusArticle,
} from "./parse-perseus-json";
/** @hidden */
export {
    parseAndMigrateUserInputMap,
    parseAndMigratePerseusRenderer,
    type ParseFailureDetail,
} from "./parse-perseus-json";

export {isSuccess, isFailure} from "./parse-perseus-json/result";
export {
    type Result,
    type Success,
    type Failure,
} from "./parse-perseus-json/result";

/** @hidden */
export {libVersion} from "./version";

export {Errors} from "./error/errors";
export {PerseusError} from "./error/perseus-error";

export * from "./data-schema";

/** @hidden */
export {pluck, mapObject} from "./utils/objective_";

/** @hidden */
export {default as blankLogic} from "./widgets/blank";
/** @hidden */
export {default as categorizerLogic} from "./widgets/categorizer";
/** @hidden */
export {default as csProgramLogic} from "./widgets/cs-program";
/** @hidden */
export {default as definitionLogic} from "./widgets/definition";
/** @hidden */
export {default as dropdownLogic} from "./widgets/dropdown";
/** @hidden */
export {default as explanationLogic} from "./widgets/explanation";
/** @hidden */
export {default as expressionLogic} from "./widgets/expression";
/** @hidden */
export {default as deriveExtraKeys} from "./widgets/expression/derive-extra-keys";
/** @hidden */
export {default as fillInTheBlankLogic} from "./widgets/fill-in-the-blank";
/** @hidden */
export {default as gradedGroupLogic} from "./widgets/graded-group";
/** @hidden */
export {default as freeResponseLogic} from "./widgets/free-response";
/** @hidden */
export {default as gradedGroupSetLogic} from "./widgets/graded-group-set";
/** @hidden */
export {default as grapherLogic} from "./widgets/grapher";
/** @hidden */
export {default as groupLogic} from "./widgets/group";
/** @hidden */
export {default as iframeLogic} from "./widgets/iframe";
/** @hidden */
export {default as imageLogic} from "./widgets/image";
/** @hidden */
export {default as inputNumberLogic} from "./widgets/input-number";
/** @hidden */
export {default as interactionLogic} from "./widgets/interaction";
/** @hidden */
export {default as interactiveGraphLogic} from "./widgets/interactive-graph";
/** @hidden */
export {default as labelImageLogic} from "./widgets/label-image";
/** @hidden */
export {default as matcherLogic} from "./widgets/matcher";
/** @hidden */
export {default as matrixLogic} from "./widgets/matrix";
/** @hidden */
export {default as measurerLogic} from "./widgets/measurer";
/** @hidden */
export {default as numberLineLogic} from "./widgets/number-line";
/** @hidden */
export {default as numericInputLogic} from "./widgets/numeric-input";
/** @hidden */
export {default as ordererLogic} from "./widgets/orderer";
/** @hidden */
export {default as phetSimulationLogic} from "./widgets/phet-simulation";
/** @hidden */
export {default as plotterLogic} from "./widgets/plotter";
/** @hidden */
export {default as pythonProgramLogic} from "./widgets/python-program";
/** @hidden */
export {default as radioLogic} from "./widgets/radio";
/** @hidden */
export {usesNumCorrect} from "./widgets/radio/radio-util";
export {
    getRadioChoiceDisplayOrder,
    enforceRadioChoiceOrdering,
    moveNoneOfTheAboveToEnd as moveRadioNoneOfTheAboveToEnd,
} from "./widgets/radio/radio-choice-order";
export {
    clearBlank,
    isTileInBank,
    placeTile,
    remainingUses,
} from "./utils/tile-placements";
export type {MaxUses, TilePlacements} from "./utils/tile-placements";
export type {
    RadioChoiceWithOriginalIndex,
    ReversedChoicePairs,
} from "./widgets/radio/radio-choice-order";
/** @hidden */
export {default as sorterLogic} from "./widgets/sorter";
/** @hidden */
export {default as tableLogic} from "./widgets/table";
/** @hidden */
export {default as videoLogic} from "./widgets/video";

/** @hidden */
export {
    convertGrapherOptionsToInteractiveGraph,
    convertGrapherUserInputToInteractiveGraph,
    convertInteractiveGraphUserInputToGrapher,
} from "./widgets/grapher/to-interactive-graph";

/** @hidden */
export {
    applyDefaultsToWidgets,
    applyDefaultsToWidget,
} from "./widgets/apply-defaults";

/** @hidden */
export {default as getDefaultAnswerArea} from "./utils/get-default-answer-area";
/** @hidden */
export {getDefaultFigureForType} from "./utils/get-default-figure-for-type";
export {default as splitPerseusItem} from "./utils/split-perseus-item";
/** @hidden */
export {splitPerseusItemJSON} from "./utils/split-perseus-item";
/** @hidden */
export {default as Registry} from "./utils/registry";

export type * from "./widgets/logic-export.types";

/** @hidden */
export * as CoreWidgetRegistry from "./widgets/core-widget-registry";
export {initializeUserInput} from "./widgets/core-widget-registry";

// Each widget's start and correct user input, shared by every renderer.
export {
    getGrapherStartUserInput,
    getGrapherCorrectUserInput,
} from "./widgets/grapher/grapher-user-input";
export {
    getCategorizerStartUserInput,
    getCategorizerCorrectUserInput,
} from "./widgets/categorizer/categorizer-user-input";
export {getCSProgramStartUserInput} from "./widgets/cs-program/cs-program-user-input";
export {
    getDropdownStartUserInput,
    getDropdownCorrectUserInput,
} from "./widgets/dropdown/dropdown-user-input";
export {
    getExpressionStartUserInput,
    getExpressionCorrectUserInput,
} from "./widgets/expression/expression-user-input";
export {getFillInTheBlankStartUserInput} from "./widgets/fill-in-the-blank/fill-in-the-blank-user-input";
export {getFreeResponseStartUserInput} from "./widgets/free-response/free-response-user-input";
export {getGroupStartUserInput} from "./widgets/group/group-user-input";
export {getIFrameStartUserInput} from "./widgets/iframe/iframe-user-input";
export {
    getInteractiveGraphStartUserInput,
    getInteractiveGraphCorrectUserInput,
} from "./widgets/interactive-graph/interactive-graph-user-input";
export {
    getLabelImageStartUserInput,
    getLabelImageCorrectUserInput,
} from "./widgets/label-image/label-image-user-input";
export {getMatcherStartUserInput} from "./widgets/matcher/matcher-user-input";
export {
    getMatrixStartUserInput,
    getMatrixCorrectUserInput,
} from "./widgets/matrix/matrix-user-input";
export {
    getNumberLineStartUserInput,
    getNumberLineCorrectUserInput,
} from "./widgets/number-line/number-line-user-input";
export {
    getNumericInputStartUserInput,
    getNumericInputCorrectUserInput,
    findCommonFractions,
    findPrecision,
} from "./widgets/numeric-input/numeric-input-user-input";
export {getOrdererStartUserInput} from "./widgets/orderer/orderer-user-input";
export {
    getPlotterStartUserInput,
    getPlotterCorrectUserInput,
} from "./widgets/plotter/plotter-user-input";
export {getRadioStartUserInput} from "./widgets/radio/radio-user-input";
export {getSorterStartUserInput} from "./widgets/sorter/sorter-user-input";
export {getTableStartUserInput} from "./widgets/table/table-user-input";

/** @hidden */
export {
    getOrdererPublicWidgetOptions,
    mergeCards,
    toCard,
} from "./widgets/orderer/orderer-util";
/** @hidden */
export type {OrdererPublicWidgetOptions} from "./widgets/orderer/orderer-util";
/** @hidden */
export {getCategorizerPublicWidgetOptions} from "./widgets/categorizer/categorizer-util";
/** @hidden */
export type {CategorizerPublicWidgetOptions} from "./widgets/categorizer/categorizer-util";
/** @hidden */
export {getCSProgramPublicWidgetOptions} from "./widgets/cs-program/cs-program-util";
/** @hidden */
export {getExpressionPublicWidgetOptions} from "./widgets/expression/expression-util";
/** @hidden */
export {getFreeResponsePublicWidgetOptions} from "./widgets/free-response/free-response-util";
/** @hidden */
export type {ExpressionPublicWidgetOptions} from "./widgets/expression/expression-util";
/** @hidden */
export {getGrapherPublicWidgetOptions} from "./widgets/grapher/grapher-util";
/** @hidden */
export type {GrapherPublicWidgetOptions} from "./widgets/grapher/grapher-util";
/** @hidden */
export {getGroupPublicWidgetOptions} from "./widgets/group/group-util";
/** @hidden */
export type {GroupPublicWidgetOptions} from "./widgets/group/group-util";
/** @hidden */
export {
    getInteractiveGraphPublicWidgetOptions,
    type InteractiveGraphPublicWidgetOptions,
} from "./widgets/interactive-graph/interactive-graph-util";
/** @hidden */
export {getLabelImagePublicWidgetOptions} from "./widgets/label-image/label-image-util";
/** @hidden */
export {
    getSorterPublicWidgetOptions,
    exceedsCardLimit,
    shuffleSorter,
    SORTER_MAX_HORIZONTAL_CARDS,
    SORTER_MAX_CARDS,
} from "./widgets/sorter/sorter-util";
/** @hidden */
export type {BlankPublicWidgetOptions} from "./widgets/blank/blank-util";
/** @hidden */
export type {SorterPublicWidgetOptions} from "./widgets/sorter/sorter-util";
/** @hidden */
export type {LabelImagePublicWidgetOptions} from "./widgets/label-image/label-image-util";
/** @hidden */
export type {LabelImageMarkerPublicData} from "./widgets/label-image/label-image-util";
/** @hidden */
export {getDropdownPublicWidgetOptions} from "./widgets/dropdown/dropdown-util";
/** @hidden */
export type {DropdownPublicWidgetOptions} from "./widgets/dropdown/dropdown-util";
/** @hidden */
export {getNumericInputPublicWidgetOptions} from "./widgets/numeric-input/numeric-input-util";
export {
    generateNumericInputExamples,
    normalizeNumericInputCorrectAnswerForms,
    shouldShowNumericInputExamples,
    unionNumericInputAnswerForms,
} from "./widgets/numeric-input/numeric-input-examples";
export type {NumericInputExampleStrings} from "./widgets/numeric-input/numeric-input-examples";
/** @hidden */
export {getNumberLinePublicWidgetOptions} from "./widgets/number-line/number-line-util";
/** @hidden */
export type {NumberLinePublicWidgetOptions} from "./widgets/number-line/number-line-util";
/** @hidden */
export {getRadioPublicWidgetOptions} from "./widgets/radio/radio-util";
/** @hidden */
export type {RadioPublicWidgetOptions} from "./widgets/radio/radio-util";
/** @hidden */
export {deriveNumCorrect} from "./widgets/radio/derive-num-correct";
/** @hidden */
export {getTablePublicWidgetOptions} from "./widgets/table/table-util";
/** @hidden */
export {getIFramePublicWidgetOptions} from "./widgets/iframe/iframe-util";
/** @hidden */
export {getMatrixPublicWidgetOptions} from "./widgets/matrix/matrix-util";
/** @hidden */
export type {MatrixPublicWidgetOptions} from "./widgets/matrix/matrix-util";
/** @hidden */
export {getPlotterPublicWidgetOptions} from "./widgets/plotter/plotter-util";
/** @hidden */
export type {PlotterPublicWidgetOptions} from "./widgets/plotter/plotter-util";
/** @hidden */
export {
    getMatcherPublicWidgetOptions,
    shuffleMatcher,
} from "./widgets/matcher/matcher-util";
/** @hidden */
export type {MatcherPublicWidgetOptions} from "./widgets/matcher/matcher-util";
/** @hidden */
export {shuffle, seededRNG, random} from "./utils/random-util";
export {default as PerseusFeatureFlags} from "./feature-flags";
/** @hidden */
export {isFeatureOn} from "./feature-flags";

/** @hidden */
export {traverse} from "./traversal";
export {isItemAccessible} from "./accessibility";
/** @hidden */
export {
    isLabeledSVG,
    getRealImageUrl,
    getBaseUrl,
    getSvgUrl,
    getDataUrl,
    getImageSizeModern,
} from "./utils/util.graphie";

// Generators
/** @hidden */
export {
    generateBlankOptions,
    generateBlankWidget,
} from "./utils/generators/blank-widget-generator";
/** @hidden */
export {
    generateDefinitionOptions,
    generateDefinitionWidget,
} from "./utils/generators/definition-widget-generator";
/** @hidden */
export {
    generateDropdownOptions,
    generateDropdownWidget,
} from "./utils/generators/dropdown-widget-generator";
/** @hidden */
export {
    generateExplanationOptions,
    generateExplanationWidget,
} from "./utils/generators/explanation-widget-generator";
/** @hidden */
export {
    generateExpressionOptions,
    generateExpressionAnswerForm,
    generateExpressionWidget,
} from "./utils/generators/expression-widget-generator";
/** @hidden */
export {
    generateAnswerTile,
    generateFillInTheBlankTile,
    generateFillInTheBlankOptions,
    generateFillInTheBlankWidget,
} from "./utils/generators/fill-in-the-blank-widget-generator";
/** @hidden */
export {
    generateFreeResponseOptions,
    generateFreeResponseWidget,
} from "./utils/generators/free-response-widget-generator";
/** @hidden */
export {
    generateGradedGroupOptions,
    generateGradedGroupWidget,
} from "./utils/generators/graded-group-widget-generator";
/** @hidden */
export {generateGradedGroupSetWidget} from "./utils/generators/graded-group-set-widget-generator";
/** @hidden */
export {
    generateGroupOptions,
    generateGroupWidget,
} from "./utils/generators/group-widget-generator";
/** @hidden */
export {
    generateImageOptions,
    generateImageWidget,
} from "./utils/generators/image-widget-generator";
export {
    generateInputNumberOptions,
    generateInputNumberWidget,
    generateInputNumberAnswer,
} from "./utils/generators/input-number-widget-generator";
/** @hidden */
export {
    generateLabelImageOptions,
    generateLabelImageWidget,
} from "./utils/generators/label-image-widget-generator";
/** @hidden */
export {
    generateMatcherOptions,
    generateMatcherWidget,
} from "./utils/generators/matcher-widget-generator";
/** @hidden */
export {
    generateMeasurerOptions,
    generateMeasurerWidget,
} from "./utils/generators/measurer-widget-generator";
/** @hidden */
export {
    generateCategorizerOptions,
    generateCategorizerWidget,
} from "./utils/generators/categorizer-widget-generator";
export {
    generateInteractiveGraphOptions,
    generateIGAngleGraph,
    generateIGCircleGraph,
    generateIGLinearGraph,
    generateIGLinearSystemGraph,
    generateIGLogarithmGraph,
    generateIGNoneGraph,
    generateIGPointGraph,
    generateIGPolygonGraph,
    generateIGQuadraticGraph,
    generateIGRayGraph,
    generateIGSegmentGraph,
    generateIGSinusoidGraph,
    generateIGTangentGraph,
    generateIGVectorGraph,
    generateIGLockedPoint,
    generateIGLockedLine,
    generateIGLockedVector,
    generateIGLockedEllipse,
    generateIGLockedPolygon,
    generateIGLockedFunction,
    generateIGLockedLabel,
    generateIGExponentialGraph,
    generateIGAbsoluteValueGraph,
    generateInteractiveGraphWidget,
    generateInteractiveGraphQuestion,
} from "./utils/generators/interactive-graph-widget-generator";
/** @hidden */
export {
    generateMatrixWidget,
    generateMatrixOptions,
} from "./utils/generators/matrix-widget-generator";
/** @hidden */
export {
    generateOrdererWidget,
    generateOrdererOptions,
    generateOrdererOption,
} from "./utils/generators/orderer-widget-generator";
/** @hidden */
export {
    generatePlotterWidget,
    generatePlotterOptions,
} from "./utils/generators/plotter-widget-generator";
/** @hidden */
export {
    generatePhetSimulationWidget,
    generatePhetSimulationOptions,
} from "./utils/generators/phet-simulation-widget-generator";
/** @hidden */
export {
    generateNumberLineOptions,
    generateNumberLineWidget,
} from "./utils/generators/number-line-widget-generator";
export {generateNumericInputWidget} from "./utils/generators/numeric-input-widget-generator";
/** @hidden */
export {
    generateNumericInputOptions,
    generateNumericInputAnswer,
} from "./utils/generators/numeric-input-widget-generator";
export {generateRadioWidget} from "./utils/generators/radio-widget-generator";
/** @hidden */
export {
    generateRadioOptions,
    generateRadioChoice,
    generateSimpleRadioQuestion,
    generateSimpleRadioItem,
} from "./utils/generators/radio-widget-generator";
/** @hidden */
export {generateVideoWidget} from "./utils/generators/video-widget-generator";
/** @hidden */
export {
    generateSorterWidget,
    generateSorterOptions,
    generateSorterLegend,
} from "./utils/generators/sorter-widget-generator";
/** @hidden */
export {generateTableOptions} from "./utils/generators/table-widget-generator";
/** @hidden */
export {generateGrapherWidgetOptions} from "./utils/generators/grapher-widget-generator";

export {
    getAnswersFromWidgets,
    injectWidgets,
} from "./utils/extract-perseus-ai-data";
/** @hidden */
export {getPerseusAIData} from "./utils/extract-perseus-ai-data";

/** @hidden */
export {excludeDenylistKeys} from "./utils/widget-prop-denylist";

import {registerCoreWidgets} from "./widgets/core-widget-registry";

registerCoreWidgets();
export {normalizeExpressionTex} from "./widgets/expression/normalize-expression-tex";
