import {registerAllWidgets} from "./widgets";

export {ItemRenderer} from "./item-renderer";
export {Renderer, parseContent} from "./renderer";
export {TeXMath} from "./math/tex-math";
export {parseContentTex, typesetMath} from "./math/typeset";
export {
    createItemStore,
    getEmptyWidgets,
    getWidgetInput,
    scoreItem,
} from "./store/item-store";
export {
    ItemStoreProvider,
    WidgetScope,
    useItemStore,
    useItemStoreApi,
    useWidgetInput,
} from "./store/hooks";
export {registerWidget, getWidget, isWidgetInline} from "./widgets/registry";
export {
    colors,
    createThemedStyles,
    darkColors,
    darkTheme,
    lightColors,
    lightTheme,
    spacing,
    typography,
    usePerseusTheme,
} from "./ui/theme";
export type {ColorScheme, Colors, PerseusTheme} from "./ui/theme";
export {TEXT_FONT_FAMILY, TextFontsProvider} from "./ui/text-fonts";

export type {
    ItemState,
    ItemStore,
    ItemUiState,
    WidgetPath,
} from "./store/item-store";
export type {NativeWidget, NativeWidgetProps} from "./widgets/registry";
export type {ImageSizes, MarkdownNode} from "./content/types";
export {Toggle} from "./ui/toggle";
export {ChoiceIndicator} from "./ui/choice-indicator";
export {Sheet} from "./ui/sheet";
export {DragLayerHost} from "./ui/drag-layer";
export {OverlayHost} from "./ui/overlay";

// Wonder Blocks components, copied from the mobile app.
export * as WonderBlocks from "./wonderblocks-rn";
export {ThemeSwitcherContext} from "./wonderblocks-rn/core/use-theme";

export {registerAllWidgets};

registerAllWidgets();
export {canRunScenario, runScenario} from "./scenarios/run-scenario";
export type {ScenarioRun} from "./scenarios/run-scenario";
