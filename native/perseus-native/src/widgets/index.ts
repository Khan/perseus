import {categorizerWidget} from "./categorizer/categorizer";
import {definitionWidget} from "./definition/definition";
import {dropdownWidget} from "./dropdown/dropdown";
import {explanationWidget} from "./explanation/explanation";
import {expressionWidget} from "./expression/expression";
import {gradedGroupWidget} from "./graded-group/graded-group";
import {gradedGroupSetWidget} from "./graded-group-set/graded-group-set";
import {imageWidget} from "./image/image";
import {interactiveGraphWidget} from "./interactive-graph/interactive-graph";
import {labelImageWidget} from "./label-image/label-image";
import {numberLineWidget} from "./number-line/number-line";
import {numericInputWidget} from "./numeric-input/numeric-input";
import {radioWidget} from "./radio/radio";
import {registerWidget} from "./registry";
import {sorterWidget} from "./sorter/sorter";
import {videoWidget} from "./video/video";

/** Registers every widget Perseus Native has ported. */
export function registerAllWidgets(): void {
    registerWidget(expressionWidget);
    registerWidget(radioWidget);
    registerWidget(numericInputWidget);
    registerWidget(imageWidget);
    registerWidget(explanationWidget);
    registerWidget(labelImageWidget);
    registerWidget(dropdownWidget);
    registerWidget(definitionWidget);
    registerWidget(gradedGroupWidget);
    registerWidget(gradedGroupSetWidget);
    registerWidget(videoWidget);
    registerWidget(categorizerWidget);
    registerWidget(numberLineWidget);
    registerWidget(sorterWidget);
    registerWidget(interactiveGraphWidget);
}
