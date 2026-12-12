import type {PlotterPublicWidgetOptions} from "./plotter-util";
import type {PerseusPlotterWidgetOptions} from "../../data-schema";
import type {PerseusPlotterUserInput} from "../../validation.types";

export function getPlotterStartUserInput(
    options: PlotterPublicWidgetOptions,
): PerseusPlotterUserInput {
    return options.starting;
}

export function getPlotterCorrectUserInput(
    options: PerseusPlotterWidgetOptions,
): PerseusPlotterUserInput {
    return options.correct;
}
