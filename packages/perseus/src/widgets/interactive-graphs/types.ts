import type {WidgetProps} from "../../types";
import type {
    PerseusInteractiveGraphUserInput,
    PerseusInteractiveGraphWidgetOptions,
} from "@khanacademy/perseus-core";
import type {
    InteractiveGraphAction,
    InteractiveGraphState,
} from "@khanacademy/perseus-graph-logic";
import type {ReactNode} from "react";

export type InteractiveGraphProps = WidgetProps<
    PerseusInteractiveGraphWidgetOptions,
    PerseusInteractiveGraphUserInput
>;

export type Dispatch = (action: InteractiveGraphAction) => unknown;

export type MafsGraphProps<T extends InteractiveGraphState> = {
    graphState: T;
    dispatch: Dispatch;
};

// InteractiveGraphElementSuite contains parts of the graph UI which need to
// end up in different sections of the DOM.
export type InteractiveGraphElementSuite = {
    graph: ReactNode;
    interactiveElementsDescription: ReactNode;
};

// The graph's state types are in perseus-graph-logic, shared with Perseus
// Native.
export type {
    InteractiveGraphState,
    UnlimitedGraphState,
    InteractiveGraphStateAnnouncement,
    InteractiveGraphStateCommon,
    SegmentGraphState,
    LinearGraphState,
    LinearSystemGraphState,
    InteractionMode,
    NoneGraphState,
    PointGraphState,
    RayGraphState,
    VectorGraphState,
    PolygonGraphState,
    CircleGraphState,
    QuadraticGraphState,
    SinusoidGraphState,
    ExponentialGraphState,
    AbsoluteValueGraphState,
    TangentGraphState,
    LogarithmGraphState,
    AngleGraphState,
    PairOfPoints,
    GraphDimensions,
    SnapTo,
} from "@khanacademy/perseus-graph-logic";
