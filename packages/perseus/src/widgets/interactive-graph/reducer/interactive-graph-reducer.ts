/* eslint-disable max-lines */
import {
    angles,
    coefficients,
    geometry,
    vector as kvector,
} from "@khanacademy/kmath";
import {approximateEqual} from "@khanacademy/perseus-core";
import {UnreachableCaseError} from "@khanacademy/wonder-stuff-core";
import {vec} from "mafs";
import _ from "underscore";

import {
    getCustomPointLabel,
    resolvePointLabel,
} from "../graphs/components/build-point-aria-label";
import {
    getArrayWithoutDuplicates,
    getAsymptoteHandleCoord,
    getQuadraticVertex,
} from "../graphs/utils";
import {clamp, clampToBox, inset, snap, X, Y} from "../math";
import {bound, boundToEdgeAndSnapToGrid, isUnlimitedGraphState} from "../utils";

import {initializeGraphState} from "./initialize-graph-state";
import {
    actions,
    CHANGE_RANGE,
    CHANGE_SNAP_STEP,
    type ChangeRange,
    type ChangeSnapStep,
    type InteractiveGraphAction,
    MOVE_ALL,
    MOVE_CENTER,
    MOVE_POINT_IN_FIGURE,
    MOVE_LINE,
    MOVE_POINT,
    MOVE_RADIUS_POINT,
    type MoveAll,
    type MoveCenter,
    type MovePointInFigure,
    type MoveLine,
    type MovePoint,
    type MoveRadiusPoint,
    REINITIALIZE,
    ADD_POINT,
    type AddPoint,
    REMOVE_POINT,
    type RemovePoint,
    DELETE_INTENT,
    type DeleteIntent,
    FOCUS_POINT,
    type FocusPoint,
    BLUR_POINT,
    type BlurPoint,
    CLICK_POINT,
    type ClickPoint,
    CHANGE_INTERACTION_MODE,
    type ChangeInteractionMode,
    CHANGE_KEYBOARD_INVITATION_VISIBILITY,
    type ChangeKeyboardInvitationVisibility,
    CLOSE_POLYGON,
    OPEN_POLYGON,
} from "./interactive-graph-action";

import type {Coord} from "../../../interactive2/types";
import type {
    AngleGraphState,
    InteractiveGraphState,
    InteractiveGraphStateAnnouncement,
    PairOfPoints,
} from "../types";
import type {QuadraticCoords} from "@khanacademy/kmath";
import type {Interval} from "mafs";

const {getAngleFromVertex, getClockwiseAngle, polar} = angles;
const {
    angleMeasures,
    ccw,
    lawOfCosines,
    magnitude,
    polygonSidesIntersect,
    reverseVector,
    sign,
    vector,
} = geometry;

const {
    getAbsoluteValueCoefficients,
    getLogarithmCoefficients,
    getExponentialCoefficients,
    getQuadraticCoefficients,
} = coefficients;

const minDistanceBetweenAngleVertexAndSidePoint = 2;

export function interactiveGraphReducer(
    state: InteractiveGraphState,
    action: InteractiveGraphAction,
): InteractiveGraphState {
    switch (action.type) {
        case REINITIALIZE:
            return initializeGraphState(action.params);
        case MOVE_POINT_IN_FIGURE:
            return doMovePointInFigure(state, action);
        case MOVE_LINE:
            return doMoveLine(state, action);
        case MOVE_ALL:
            return doMoveAll(state, action);
        case MOVE_POINT:
            return doMovePoint(state, action);
        case MOVE_CENTER:
            return doMoveCenter(state, action);
        case MOVE_RADIUS_POINT:
            return doMoveRadiusPoint(state, action);
        case CHANGE_SNAP_STEP:
            return doChangeSnapStep(state, action);
        case CHANGE_RANGE:
            return doChangeRange(state, action);
        case ADD_POINT:
            return doAddPoint(state, action);
        case REMOVE_POINT:
            return doRemovePoint(state, action);
        case FOCUS_POINT:
            return doFocusPoint(state, action);
        case BLUR_POINT:
            return doBlurPoint(state, action);
        case DELETE_INTENT:
            return doDeleteIntent(state, action);
        case CLICK_POINT:
            return doClickPoint(state, action);
        case CLOSE_POLYGON:
            return doClosePolygon(state);
        case OPEN_POLYGON:
            return doOpenPolygon(state);
        case CHANGE_INTERACTION_MODE:
            return doChangeInteractionMode(state, action);
        case CHANGE_KEYBOARD_INVITATION_VISIBILITY:
            return doChangeKeyboardInvitationVisibility(state, action);
        default:
            throw new UnreachableCaseError(action);
    }
}

function doDeleteIntent(
    state: InteractiveGraphState,
    action: DeleteIntent,
): InteractiveGraphState {
    // For unlimited point graphs
    if (isUnlimitedGraphState(state)) {
        // Remove the last point that was focused, if any
        if (state.focusedPointIndex !== null) {
            return doRemovePoint(
                state,
                actions.pointGraph.removePoint(state.focusedPointIndex),
            );
        }
    }
    return state;
}

function doFocusPoint(
    state: InteractiveGraphState,
    action: FocusPoint,
): InteractiveGraphState {
    switch (state.type) {
        case "polygon":
        case "point":
            return {
                ...state,
                focusedPointIndex: action.index,
            };
        default:
            return state;
    }
}

function doBlurPoint(
    state: InteractiveGraphState,
    action: BlurPoint,
): InteractiveGraphState {
    switch (state.type) {
        case "polygon":
        case "point":
            const nextState = {
                ...state,
                showRemovePointButton: false,
            };

            if (state.interactionMode === "mouse") {
                nextState.focusedPointIndex = null;
            }

            return nextState;
        default:
            return state;
    }
}

function doClickPoint(
    state: InteractiveGraphState,
    action: ClickPoint,
): InteractiveGraphState {
    if (isUnlimitedGraphState(state)) {
        return {
            ...state,
            focusedPointIndex: action.index,
            showRemovePointButton: true,
        };
    }

    return state;
}

function doClosePolygon(state: InteractiveGraphState): InteractiveGraphState {
    if (isUnlimitedGraphState(state) && state.type === "polygon") {
        // We want to remove any duplicate points when closing the polygon to
        // (1) prevent the polygon from sides with length zero, and
        // (2) make sure the question is can be marked correct if the polygon
        //     LOOKS correct, even if two of the points are at the same coords.
        const noDupedPoints = getArrayWithoutDuplicates(state.coords);

        return {
            ...state,
            coords: noDupedPoints,
            closedPolygon: true,
        };
    }

    return state;
}

function doOpenPolygon(state: InteractiveGraphState): InteractiveGraphState {
    if (isUnlimitedGraphState(state) && state.type === "polygon") {
        return {
            ...state,
            closedPolygon: false,
        };
    }

    return state;
}

function doChangeInteractionMode(
    state: InteractiveGraphState,
    action: ChangeInteractionMode,
): InteractiveGraphState {
    if (isUnlimitedGraphState(state)) {
        const nextKeyboardInvitation =
            action.mode === "keyboard"
                ? false
                : state.showKeyboardInteractionInvitation;
        return {
            ...state,
            interactionMode: action.mode,
            showKeyboardInteractionInvitation: nextKeyboardInvitation,
        };
    }

    return state;
}

function doChangeKeyboardInvitationVisibility(
    state: InteractiveGraphState,
    action: ChangeKeyboardInvitationVisibility,
): InteractiveGraphState {
    if (isUnlimitedGraphState(state)) {
        return {
            ...state,
            showKeyboardInteractionInvitation: action.shouldShow,
            hasBeenInteractedWith: true,
        };
    }

    return state;
}

function doMovePointInFigure(
    state: InteractiveGraphState,
    action: MovePointInFigure,
): InteractiveGraphState {
    switch (state.type) {
        case "segment":
        case "linear-system": {
            const newValue = boundToEdgeAndSnapToGrid(
                action.destination,
                state,
            );
            const newCoords = updateAtIndex({
                array: state.coords,
                index: action.figureIndex,
                update: (tuple) =>
                    setAtIndex({
                        array: tuple,
                        index: action.pointIndex,
                        newValue,
                    }),
            });

            const coordsToCheck = newCoords[action.figureIndex];
            if (coordsOverlap(coordsToCheck)) {
                return state;
            }

            // pointLabels is a flat array across all lines/segments, indexed
            // by figureIndex * 2 + pointIndex (matching the render side).
            const sharedAnnouncement = {
                pointIndex: action.pointIndex,
                pointLabel: getCustomPointLabel(
                    state.pointLabels,
                    action.figureIndex * 2 + action.pointIndex,
                ),
                x: newValue[X],
                y: newValue[Y],
            };
            const stateAnnouncement: InteractiveGraphStateAnnouncement =
                state.type === "segment"
                    ? {
                          type: "move-segment-point",
                          segmentIndex: action.figureIndex,
                          totalSegments: state.coords.length,
                          ...sharedAnnouncement,
                      }
                    : {
                          type: "move-linear-system-point",
                          lineIndex: action.figureIndex,
                          ...sharedAnnouncement,
                      };

            return {
                ...state,
                hasBeenInteractedWith: true,
                coords: newCoords,
                stateAnnouncement,
            };
        }
        case "ray":
        case "linear":
        case "vector": {
            const newValue = boundToEdgeAndSnapToGrid(
                action.destination,
                state,
            );
            const newCoords = setAtIndex({
                array: state.coords,
                index: action.pointIndex,
                newValue,
            });

            if (coordsOverlap(newCoords)) {
                return state;
            }

            // Determine the correct state announcement
            // by the graph type.
            let stateAnnouncement: InteractiveGraphStateAnnouncement;
            if (state.type === "ray") {
                stateAnnouncement = {
                    type: "move-ray-point",
                    pointIndex: action.pointIndex,
                    pointLabel: getCustomPointLabel(
                        state.pointLabels,
                        action.pointIndex,
                    ),
                    x: newValue[X],
                    y: newValue[Y],
                };
            } else if (state.type === "vector") {
                stateAnnouncement = {
                    type: "move-vector-point",
                    pointIndex: action.pointIndex,
                    x: newValue[X],
                    y: newValue[Y],
                };
            } else {
                stateAnnouncement = {
                    type: "move-point",
                    pointLabel: resolvePointLabel(
                        state.pointLabels,
                        action.pointIndex,
                    ),
                    x: newValue[X],
                    y: newValue[Y],
                };
            }

            return {
                ...state,
                hasBeenInteractedWith: true,
                coords: newCoords,
                stateAnnouncement,
            };
        }
        case "circle":
            throw new Error(
                `Don't use movePointInFigure for circle graphs. Use moveCenter or moveRadiusPoint.`,
            );
        case "angle":
        case "none":
        case "point":
        case "polygon":
        case "quadratic":
        case "sinusoid":
        case "absolute-value":
        case "tangent":
        case "exponential":
        case "logarithm":
            throw new Error(
                `Don't use movePointInFigure for ${state.type} graphs. Use movePoint instead!`,
            );
        default:
            throw new UnreachableCaseError(state);
    }
}

// (LEMS-2050): Update the reducer so that we have a separate action for moving one line
// and another action for moving multiple lines
function doMoveLine(
    state: InteractiveGraphState,
    action: MoveLine,
): InteractiveGraphState {
    const {snapStep, range} = state;
    const {newStart} = action;

    switch (state.type) {
        case "segment":
        case "linear-system": {
            if (action.itemIndex === undefined) {
                throw new Error("Please provide index of line to move");
            }
            const currentLine = state.coords[action.itemIndex];
            const constrainedLine = constrainShapePreservingMove(
                currentLine,
                newStart,
                {snapStep, range},
            );
            const newCoords = setAtIndex({
                array: state.coords,
                index: action.itemIndex,
                newValue: constrainedLine,
            });

            const stateAnnouncement: InteractiveGraphStateAnnouncement =
                state.type === "segment"
                    ? {
                          type: "move-segment-line",
                          coords: constrainedLine,
                      }
                    : {
                          type: "move-linear-system-line",
                          lineIndex: action.itemIndex,
                          coords: constrainedLine,
                      };

            return {
                ...state,
                type: state.type,
                hasBeenInteractedWith: true,
                coords: newCoords,
                stateAnnouncement,
            };
        }
        case "ray":
        case "linear":
        case "vector": {
            const constrainedLine = constrainShapePreservingMove(
                state.coords,
                newStart,
                {snapStep, range},
            );

            let type: "move-ray-line" | "move-vector-line" | "move-linear-line";
            if (state.type === "ray") {
                type = "move-ray-line";
            } else if (state.type === "vector") {
                type = "move-vector-line";
            } else {
                type = "move-linear-line";
            }

            const stateAnnouncement: InteractiveGraphStateAnnouncement = {
                type,
                coords: constrainedLine,
            };
            return {
                ...state,
                type: state.type,
                hasBeenInteractedWith: true,
                coords: constrainedLine,
                stateAnnouncement,
            };
        }
        default:
            return state;
    }
}

function doMoveAll(
    state: InteractiveGraphState,
    action: MoveAll,
): InteractiveGraphState {
    const {snapStep, range} = state;
    const {newStart} = action;
    switch (state.type) {
        case "polygon": {
            const useGridSnap =
                state.snapTo !== "sides" && state.snapTo !== "angles";
            const desiredDelta = vec.sub(newStart, state.coords[0]);
            const change = getChange(state.coords, desiredDelta, {
                snapStep: useGridSnap ? snapStep : [0, 0],
                range,
            });
            const newCoords = state.coords.map((point: vec.Vector2) =>
                useGridSnap
                    ? snap(snapStep, vec.add(point, change))
                    : vec.add(point, change),
            );
            return {
                ...state,
                hasBeenInteractedWith: true,
                coords: newCoords,
                stateAnnouncement: {
                    type: "move-polygon",
                    coords: newCoords,
                    pointLabels: state.pointLabels,
                },
            };
        }
        default:
            return state;
    }
}

function doMovePoint(
    state: InteractiveGraphState,
    action: MovePoint,
): InteractiveGraphState {
    switch (state.type) {
        case "angle":
            // If the index is 1, we are moving the vertex of the angle,
            // which will move the other two points as well
            const newState = (() => {
                if (action.index === 1) {
                    const updatedCoords = boundAndSnapAngleVertex(
                        state,
                        action,
                    );

                    return {
                        ...state,
                        hasBeenInteractedWith: true,
                        coords: updatedCoords,
                    };
                }
                return {
                    ...state,
                    hasBeenInteractedWith: true,
                    coords: setAtIndex({
                        array: state.coords,
                        index: action.index,
                        newValue: boundAndSnapAngleEndPoints(
                            action.destination,
                            state,
                            action.index,
                        ),
                    }),
                };
            })();
            if (angleSidePointsTooCloseToVertex(newState)) {
                // cancel the move
                return state;
            }
            return {
                ...newState,
                stateAnnouncement: {
                    type: "move-angle-point",
                    pointIndex: action.index,
                    // A custom author label (when set) identifies the point
                    // in the side/vertex wording; the announcement helper
                    // falls back to the sequence number otherwise.
                    pointLabel: getCustomPointLabel(
                        state.pointLabels,
                        action.index,
                    ),
                    x: newState.coords[action.index][X],
                    y: newState.coords[action.index][Y],
                    angleMeasure: getClockwiseAngle(
                        newState.coords,
                        newState.allowReflexAngles ?? false,
                    ),
                },
            };

        case "polygon":
            let newValue: vec.Vector2;
            if (state.snapTo === "sides") {
                newValue = boundAndSnapToSides(
                    action.destination,
                    state,
                    action.index,
                );
            } else if (state.snapTo === "angles") {
                newValue = boundAndSnapToPolygonAngle(
                    action.destination,
                    state,
                    action.index,
                );
            } else {
                newValue = boundToEdgeAndSnapToGrid(action.destination, state);
            }

            const newCoords = setAtIndex({
                array: state.coords,
                index: action.index,
                newValue: newValue,
            });

            // Boolean value to track whether we can let the polygon sides interact.
            // They can interact if it's an unlimited polygon that is open.
            const polygonSidesCanIntersect =
                state.numSides === "unlimited" && !state.closedPolygon;

            // Reject the move if it would cause the sides of the polygon to cross.
            if (!polygonSidesCanIntersect && polygonSidesIntersect(newCoords)) {
                return state;
            }

            return {
                ...state,
                hasBeenInteractedWith: true,
                coords: newCoords,
                stateAnnouncement: {
                    type: "move-point",
                    pointLabel: resolvePointLabel(
                        state.pointLabels,
                        action.index,
                    ),
                    x: newValue[X],
                    y: newValue[Y],
                },
            };
        case "point": {
            const newCoord = boundToEdgeAndSnapToGrid(
                action.destination,
                state,
            );
            return {
                ...state,
                hasBeenInteractedWith: true,
                focusedPointIndex: action.index,
                coords: setAtIndex({
                    array: state.coords,
                    index: action.index,
                    newValue: newCoord,
                }),
                stateAnnouncement: {
                    type: "move-point",
                    pointLabel: resolvePointLabel(
                        state.pointLabels,
                        action.index,
                    ),
                    x: newCoord[X],
                    y: newCoord[Y],
                },
            };
        }
        case "sinusoid": {
            // First, we need to make sure to bound the new coordinates to the graph range
            const destination = action.destination;
            const boundDestination = boundToEdgeAndSnapToGrid(
                destination,
                state,
            );

            // Then, we need to verify that the new coordinates are not on the same
            // vertical line. If they are, then we don't want to move the point
            const newCoords: vec.Vector2[] = [...state.coords];
            newCoords[action.index] = boundDestination;
            if (newCoords[0][X] === newCoords[1][X]) {
                return state;
            }

            return {
                ...state,
                hasBeenInteractedWith: true,
                coords: setAtIndex({
                    array: state.coords,
                    index: action.index,
                    newValue: boundDestination,
                }),
                stateAnnouncement: {
                    type: "move-sinusoid-point",
                    pointIndex: action.index,
                    pointLabel: getCustomPointLabel(
                        state.pointLabels,
                        action.index,
                    ),
                    x: newCoords[action.index][X],
                    y: newCoords[action.index][Y],
                    otherY: newCoords[1 - action.index][Y],
                },
            };
        }
        case "exponential": {
            const boundDestination = boundToEdgeAndSnapToGrid(
                action.destination,
                state,
            );
            const newCoords: vec.Vector2[] = [...state.coords];
            newCoords[action.index] = boundDestination;

            // Both points must have different x-values (makes b undefined if same)
            if (newCoords[0][X] === newCoords[1][X]) {
                return state;
            }

            // Point cannot overlap the asymptote's drag handle.
            const expHandle = getAsymptoteHandleCoord(
                "horizontal",
                state.range,
                state.asymptote,
            );
            if (
                boundDestination[X] === expHandle[X] &&
                boundDestination[Y] === expHandle[Y]
            ) {
                return state;
            }

            return {
                ...state,
                hasBeenInteractedWith: true,
                coords: setAtIndex({
                    array: state.coords,
                    index: action.index,
                    newValue: boundDestination,
                }),
                stateAnnouncement: {
                    type: "move-exponential-point",
                    pointIndex: action.index,
                    pointLabel: getCustomPointLabel(
                        state.pointLabels,
                        action.index,
                    ),
                    x: boundDestination[X],
                    y: boundDestination[Y],
                    hasCurve:
                        getExponentialCoefficients(
                            newCoords,
                            state.asymptote,
                        ) !== undefined,
                },
            };
        }
        case "logarithm": {
            const boundDestination = boundToEdgeAndSnapToGrid(
                action.destination,
                state,
            );
            const newCoords: vec.Vector2[] = [...state.coords];
            newCoords[action.index] = boundDestination;

            // Both points must have different x-values
            // (same x makes the logarithm coefficient computation degenerate)
            if (newCoords[0][X] === newCoords[1][X]) {
                return state;
            }

            // Both points must have different y-values
            // (same y makes the logarithm coefficient computation degenerate)
            if (newCoords[0][Y] === newCoords[1][Y]) {
                return state;
            }

            // Point cannot overlap the asymptote's drag handle.
            const logHandle = getAsymptoteHandleCoord(
                "vertical",
                state.range,
                state.asymptote,
            );
            if (
                boundDestination[X] === logHandle[X] &&
                boundDestination[Y] === logHandle[Y]
            ) {
                return state;
            }

            return {
                ...state,
                hasBeenInteractedWith: true,
                coords: setAtIndex({
                    array: state.coords,
                    index: action.index,
                    newValue: boundDestination,
                }),
                stateAnnouncement: {
                    type: "move-logarithm-point",
                    pointIndex: action.index,
                    pointLabel: getCustomPointLabel(
                        state.pointLabels,
                        action.index,
                    ),
                    x: boundDestination[X],
                    y: boundDestination[Y],
                    hasCurve:
                        getLogarithmCoefficients(newCoords, state.asymptote) !==
                        undefined,
                },
            };
        }
        case "absolute-value": {
            const boundDestination = boundToEdgeAndSnapToGrid(
                action.destination,
                state,
            );

            // Reject the move if both points would share the same x-coordinate
            // (would make slope undefined)
            const newCoords: vec.Vector2[] = [...state.coords];
            newCoords[action.index] = boundDestination;
            if (newCoords[0][X] === newCoords[1][X]) {
                return state;
            }

            return {
                ...state,
                hasBeenInteractedWith: true,
                coords: setAtIndex({
                    array: state.coords,
                    index: action.index,
                    newValue: boundDestination,
                }),
                stateAnnouncement: {
                    type: "move-absolute-value-point",
                    pointIndex: action.index,
                    pointLabel: getCustomPointLabel(
                        state.pointLabels,
                        action.index,
                    ),
                    x: boundDestination[X],
                    y: boundDestination[Y],
                    slope: getAbsoluteValueCoefficients(newCoords)[0],
                },
            };
        }
        case "tangent": {
            const boundDestination = boundToEdgeAndSnapToGrid(
                action.destination,
                state,
            );

            // Reject the move if it would place both points on the same
            // vertical or horizontal line. Neither is a valid tangent:
            // same-x control points produce division by zero in
            // getTangentCoefficients (angularFrequency = π/(4*0)), and
            // same-y control points produce a zero amplitude, collapsing
            // the curve to a flat line with no asymptotes.
            const newCoords: vec.Vector2[] = [...state.coords];
            newCoords[action.index] = boundDestination;
            if (
                newCoords[0][X] === newCoords[1][X] ||
                newCoords[0][Y] === newCoords[1][Y]
            ) {
                return state;
            }

            return {
                ...state,
                hasBeenInteractedWith: true,
                coords: setAtIndex({
                    array: state.coords,
                    index: action.index,
                    newValue: boundDestination,
                }),
                stateAnnouncement: {
                    type: "move-tangent-point",
                    pointIndex: action.index,
                    pointLabel: getCustomPointLabel(
                        state.pointLabels,
                        action.index,
                    ),
                    x: boundDestination[X],
                    y: boundDestination[Y],
                },
            };
        }
        case "quadratic": {
            // Set up the new coords and check if the quadratic coefficients are valid
            const newCoords: QuadraticCoords = [...state.coords];

            // Bind the new destination to the graph range/snapStep and then get the quadratic coefficients
            const boundDestination = boundToEdgeAndSnapToGrid(
                action.destination,
                state,
            );
            newCoords[action.index] = boundDestination;
            const QuadraticCoefficients = getQuadraticCoefficients(newCoords);

            // If the new destination results in an invalid quadratic equation, we don't want to move the point
            if (QuadraticCoefficients === undefined) {
                return state;
            }

            const vertex = getQuadraticVertex(QuadraticCoefficients);

            return {
                ...state,
                hasBeenInteractedWith: true,
                coords: setAtIndex({
                    array: state.coords,
                    index: action.index,
                    newValue: boundDestination,
                }),
                stateAnnouncement: {
                    type: "move-quadratic-point",
                    pointIndex: action.index,
                    pointLabel: getCustomPointLabel(
                        state.pointLabels,
                        action.index,
                    ),
                    x: boundDestination[X],
                    y: boundDestination[Y],
                    vertex,
                },
            };
        }
        default:
            throw new Error(
                "The movePoint action is only for point, quadratic, and polygon graphs",
            );
    }
}

function doMoveCenter(
    state: InteractiveGraphState,
    action: MoveCenter,
): InteractiveGraphState {
    switch (state.type) {
        case "circle": {
            // Constrain the center of the circle to the chart range
            const constrainedCenter = boundToEdgeAndSnapToGrid(
                action.destination,
                state,
            );

            // Reposition the radius point based on the new center
            // (spread to make sure we're not going to  mutate anything)
            const newRadiusPoint: vec.Vector2 = [
                ...vec.add(
                    state.radiusPoint,
                    vec.sub(constrainedCenter, state.center),
                ),
            ];

            // Try to position the radius handle in a visible spot
            // if it otherwise would be off the chart
            // ex: if the handle is on the right and we move the center
            // to the rightmost position, move the handle to the left
            const [xMin, xMax] = state.range[X];
            const [radX] = newRadiusPoint;
            if (radX < xMin || radX > xMax) {
                const xJumpDist = (radX - constrainedCenter[X]) * 2;
                const possibleNewX = radX - xJumpDist;
                if (possibleNewX >= xMin && possibleNewX <= xMax) {
                    newRadiusPoint[X] = possibleNewX;
                } else {
                    // Circle is wider than the graph's half-span, so
                    // neither side of the new center fits the radius
                    // handle within range. Reject the move.
                    return state;
                }
            }

            return {
                ...state,
                hasBeenInteractedWith: true,
                center: constrainedCenter,
                radiusPoint: newRadiusPoint,
                stateAnnouncement: {
                    type: "move-center",
                    x: constrainedCenter[X],
                    y: constrainedCenter[Y],
                },
            };
        }
        case "exponential": {
            // Move the asymptote vertically only
            const newY = boundAndSnapToGrid(action.destination, state)[Y];
            if (newY === state.asymptote) {
                return state;
            }
            // Reject if the asymptote's drag handle would land on a point.
            const expFutureHandle = getAsymptoteHandleCoord(
                "horizontal",
                state.range,
                newY,
            );
            if (
                state.coords.some(
                    (c) =>
                        c[X] === expFutureHandle[X] &&
                        c[Y] === expFutureHandle[Y],
                )
            ) {
                return state;
            }
            return {
                ...state,
                hasBeenInteractedWith: true,
                asymptote: newY,
                stateAnnouncement: {
                    type: "move-exponential-asymptote",
                    asymptoteY: newY,
                },
            };
        }
        case "logarithm": {
            // Move the asymptote horizontally only
            const newX = boundAndSnapToGrid(action.destination, state)[X];
            if (newX === state.asymptote) {
                return state;
            }
            // Reject if the asymptote's drag handle would land on a point.
            const logFutureHandle = getAsymptoteHandleCoord(
                "vertical",
                state.range,
                newX,
            );
            if (
                state.coords.some(
                    (c) =>
                        c[X] === logFutureHandle[X] &&
                        c[Y] === logFutureHandle[Y],
                )
            ) {
                return state;
            }
            return {
                ...state,
                hasBeenInteractedWith: true,
                asymptote: newX,
                stateAnnouncement: {
                    type: "move-logarithm-asymptote",
                    asymptoteX: newX,
                },
            };
        }
        default:
            throw new Error(
                "The doMoveCenter action is only for circle, exponential, or logarithm graphs",
            );
    }
}

function doMoveRadiusPoint(
    state: InteractiveGraphState,
    action: MoveRadiusPoint,
): InteractiveGraphState {
    switch (state.type) {
        case "circle": {
            // The radius point is locked to the same y as the center.
            // boundToEdgeAndSnapToGrid handles the x clamp + snap and
            // also keeps the result on the snap grid for non-aligned
            // configurations (e.g., snap=2 with range=[0,7]).
            const nextRadiusPoint = boundToEdgeAndSnapToGrid(
                [action.destination[X], state.center[1]],
                state,
            );

            // The radius point can't converge with the center.
            // kvector.equal compares coordinates numerically so a
            // -0 from the snap math equals +0.
            if (kvector.equal(nextRadiusPoint, state.center)) {
                return state;
            }

            return {
                ...state,
                hasBeenInteractedWith: true,
                radiusPoint: nextRadiusPoint,
                stateAnnouncement: {
                    type: "move-radius-point",
                    x: nextRadiusPoint[X],
                    y: nextRadiusPoint[Y],
                    centerX: state.center[X],
                    radius: vec.dist(state.center, nextRadiusPoint),
                    pointLabel: getCustomPointLabel(state.pointLabels, 0),
                },
            };
        }
        default:
            throw new Error(
                "The doMoveRadiusPoint action is only for circle graphs",
            );
    }
}

function doChangeSnapStep(
    state: InteractiveGraphState,
    action: ChangeSnapStep,
): InteractiveGraphState {
    if (
        // Deep equality check since these are arrays
        _.isEqual(state.snapStep, action.snapStep)
    ) {
        return state;
    }

    return {
        ...state,
        snapStep: action.snapStep,
    };
}

function doChangeRange(
    state: InteractiveGraphState,
    action: ChangeRange,
): InteractiveGraphState {
    if (
        // Deep equality check since these are arrays
        _.isEqual(state.range, action.range)
    ) {
        return state;
    }

    return {
        ...state,
        range: action.range,
    };
}

function doAddPoint(
    state: InteractiveGraphState,
    action: AddPoint,
): InteractiveGraphState {
    if (!isUnlimitedGraphState(state)) {
        return state;
    }
    const {snapStep} = state;
    const snappedPoint = snap(snapStep, action.location);

    // Check if there's already a point in that spot
    for (const point of state.coords) {
        if (point[X] === snappedPoint[X] && point[Y] === snappedPoint[Y]) {
            return state;
        }
    }

    const newCoords = [...state.coords, snappedPoint];

    // If there's no point in spot where we want the new point to go we add it there
    return {
        ...state,
        hasBeenInteractedWith: true,
        coords: newCoords,
        showRemovePointButton: true,
        focusedPointIndex: newCoords.length - 1,
    };
}

function doRemovePoint(
    state: InteractiveGraphState,
    action: RemovePoint,
): InteractiveGraphState {
    if (!isUnlimitedGraphState(state)) {
        return state;
    }

    const nextFocusedPointIndex: number | null =
        state.coords.length > 1 ? state.coords.length - 2 : null;

    return {
        ...state,
        coords: state.coords.filter((_, i) => i !== action.index),
        focusedPointIndex: nextFocusedPointIndex,
        showRemovePointButton: nextFocusedPointIndex !== null ? true : false,
    };
}

const getDeltaVertex = (
    maxMoves: vec.Vector2[],
    minMoves: vec.Vector2[],
    delta: vec.Vector2,
): vec.Vector2 => {
    const [deltaX, deltaY] = delta;
    const maxXMove = Math.min(...maxMoves.map((move) => move[X]));
    const maxYMove = Math.min(...maxMoves.map((move) => move[Y]));
    const minXMove = Math.max(...minMoves.map((move) => move[X]));
    const minYMove = Math.max(...minMoves.map((move) => move[Y]));
    const dx = clamp(deltaX, minXMove, maxXMove);
    const dy = clamp(deltaY, minYMove, maxYMove);
    return [dx, dy];
};

const getChange = (
    coords: readonly vec.Vector2[],
    delta: vec.Vector2,
    constraintOpts: {snapStep: vec.Vector2; range: [Interval, Interval]},
): vec.Vector2 => {
    const maxMoves = coords.map((point: vec.Vector2) =>
        maxMove({...constraintOpts, point}),
    );
    const minMoves = coords.map((point: vec.Vector2) =>
        minMove({...constraintOpts, point}),
    );
    const [dx, dy] = getDeltaVertex(maxMoves, minMoves, delta);
    return [dx, dy];
};

// Translates both endpoints by the largest delta that keeps them in bounds.
const constrainShapePreservingMove = (
    currentLine: PairOfPoints,
    newStart: vec.Vector2,
    constraintOpts: {snapStep: vec.Vector2; range: [Interval, Interval]},
): PairOfPoints => {
    const desiredDelta = vec.sub(newStart, currentLine[0]);
    const change = getChange(currentLine, desiredDelta, constraintOpts);
    const {snapStep} = constraintOpts;
    return [
        snap(snapStep, vec.add(currentLine[0], change)),
        snap(snapStep, vec.add(currentLine[1], change)),
    ];
};

interface ConstraintArgs {
    snapStep: vec.Vector2;
    range: [Interval, Interval];
    point: vec.Vector2;
}

// Less than or approximately equal
function leq(a: any, b) {
    return a < b || approximateEqual(a, b);
}

function boundAndSnapToGrid(
    point: vec.Vector2,
    {snapStep, range}: {snapStep: vec.Vector2; range: [Interval, Interval]},
) {
    return snap(snapStep, bound({snapStep, range, point}));
}

function boundAndSnapAngleVertex(
    {
        range,
        coords,
        snapStep,
    }: {
        range: [Interval, Interval];
        coords: [Coord, Coord, Coord];
        snapStep: vec.Vector2;
    },
    {destination}: {destination: vec.Vector2},
) {
    // Needed to prevent updating the original coords before the checks for
    // degenerate triangles and overlapping sides
    const coordsCopy: [Coord, Coord, Coord] = [...coords];

    // Get the current and upcoming positions of the vertex
    const startingVertex = coordsCopy[1];

    // Prevent the vertex from getting too close to the edge, so that all
    // points of the angle can fit within the graph bounds.
    const insetAmount = vec.add(snapStep, [
        minDistanceBetweenAngleVertexAndSidePoint,
        minDistanceBetweenAngleVertexAndSidePoint,
    ]);
    const newVertex = clampToBox(
        inset(insetAmount, range),
        snap(snapStep, destination),
    );

    // Get the vector from the starting vertex to the new vertex
    const delta = vec.add(newVertex, reverseVector(startingVertex));

    // Apply the delta to each of the other two points so that the angle is maintained
    const newPoints: Record<string, any> = {};
    for (const i of [0, 2]) {
        const oldPoint = coordsCopy[i];
        let newPoint = vec.add(oldPoint, delta);

        let angle = getAngleFromVertex(newVertex, newPoint);
        angle *= Math.PI / 180;

        newPoint = constrainToBoundsOnAngle(newPoint, angle, range, snapStep);
        newPoints[i] = newPoint;
    }

    // Update the vertex after snapping to the snapStep
    newPoints[1] = newVertex;
    Object.entries(newPoints).forEach(([i, newPoint]) => {
        coordsCopy[i] = newPoint;
    });
    return coordsCopy;
}

// This function is used to ensure that the vertex of
// an angle is not too close to the other points
function tooClose(
    point1: vec.Vector2,
    point2: vec.Vector2,
    range: [Interval, Interval],
) {
    const safeDistance = 2;
    const distance = vec.dist(point1, point2);
    return distance < safeDistance;
}

function constrainToBoundsOnAngle(
    point: vec.Vector2,
    angle: number,
    range: [Interval, Interval],
    snapStep: vec.Vector2,
): vec.Vector2 {
    // We're subtracting the snapStep from the lower bound and adding it to the upper bound
    // to ensure that the point is within the bounds of the graph even after snapping to the nearest degree
    const lower: vec.Vector2 = [
        range[0][0] + snapStep[0],
        range[1][0] + snapStep[0],
    ];
    const upper: vec.Vector2 = [
        range[0][1] - snapStep[1],
        range[1][1] - snapStep[1],
    ];

    let result = point;

    if (result[0] < lower[0]) {
        result = [
            lower[0],
            result[1] + (lower[0] - result[0]) * Math.tan(angle),
        ];
    } else if (result[0] > upper[0]) {
        result = [
            upper[0],
            result[1] - (result[0] - upper[0]) * Math.tan(angle),
        ];
    }

    if (result[1] < lower[1]) {
        result = [
            result[0] + (lower[1] - result[1]) / Math.tan(angle),
            lower[1],
        ];
    } else if (result[1] > upper[1]) {
        result = [
            result[0] - (result[1] - upper[1]) / Math.tan(angle),
            upper[1],
        ];
    }

    return result;
}

function boundAndSnapAngleEndPoints(
    destinationPoint: vec.Vector2,
    {
        range,
        coords,
        snapDegrees,
        angleOffsetDeg,
        snapStep,
    }: {
        range: [Interval, Interval];
        coords: Coord[];
        snapDegrees?: number;
        angleOffsetDeg?: number | null;
        snapStep: vec.Vector2;
    },
    index: number,
) {
    const snap = snapDegrees || 1;
    const offsetDegrees = angleOffsetDeg || 0;

    // Needed to prevent updating the original coords before the checks for
    // degenerate triangles and overlapping sides
    const coordsCopy = [...coords];

    // We want to subtract or add the snapStep to the lower and upper bounds
    // respectively to ensure that the point is within the bounds of the graph
    // even after snapping to the nearest degree
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    const angleRange = [
        [range[0][0] + snapStep[0], range[0][1] - snapStep[0]],
        [range[1][0] + snapStep[1], range[1][1] - snapStep[1]],
    ] as [Interval, Interval];

    // Takes the destination point and makes sure it is within the bounds of the graph
    // SnapStep is [0, 0] because we don't want to snap these points to the grid at all
    const boundPoint = bound({
        snapStep: [0, 0],
        range: angleRange,
        point: destinationPoint,
    });
    coordsCopy[index] = boundPoint;

    // Get the vertex of the angle
    const vertex = coords[1];

    // Gets the angle between the coords and the vertex
    let angle = getAngleFromVertex(coordsCopy[index], vertex);

    // Snap the angle to the nearest multiple of snapDegrees (if provided)
    angle = Math.round((angle - offsetDegrees) / snap) * snap + offsetDegrees;

    // add 0.01 to prevent rounding errors from causing the point to snap to
    // a location that is too close to the vertex.
    const minDistance = minDistanceBetweenAngleVertexAndSidePoint + 0.01;
    const distance = Math.max(vec.dist(coordsCopy[index], vertex), minDistance);
    const snappedValue = vec.add(vertex, polar(distance, angle));

    return snappedValue;
}

function angleSidePointsTooCloseToVertex(state: AngleGraphState): boolean {
    return (
        tooClose(state.coords[0], state.coords[1], state.range) ||
        tooClose(state.coords[2], state.coords[1], state.range)
    );
}

function boundAndSnapToPolygonAngle(
    destinationPoint: vec.Vector2,
    {
        range,
        coords,
    }: {
        range: [Interval, Interval];
        coords: Coord[];
    },
    index: number,
) {
    const startingPoint = coords[index];

    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    return calculateAngleSnap(
        destinationPoint,
        range,
        coords,
        index,
        startingPoint,
    ) as vec.Vector2;
}

export function calculateAngleSnap(
    destinationPoint: vec.Vector2,
    range: [Interval, Interval],
    coords: Coord[],
    index: number,
    startingPoint: vec.Vector2,
) {
    // Needed to prevent updating the original coords before the checks for
    // degenerate triangles and overlapping sides
    const coordsCopy = [...coords];

    // Takes the destination point and makes sure it is within the bounds of the graph
    // SnapStep is [0, 0] because we don't want to snap to the grid
    coordsCopy[index] = bound({
        snapStep: [0, 0],
        range,
        point: destinationPoint,
    });

    // Gets the radian angles between the coords and maps them to degrees
    const angles = angleMeasures(coordsCopy).map(
        (angle) => (angle * 180) / Math.PI,
    );

    // Gets the relative index of a point
    const rel = (j): number => {
        return (index + j + coordsCopy.length) % coordsCopy.length;
    };

    // Round the angles to left and right of the current point
    _.each([-1, 1], function (j) {
        angles[rel(j)] = Math.round(angles[rel(j)]);
    });

    const getAngle = function (a: number, vertex, b: number) {
        const angle = getClockwiseAngle([
            coordsCopy[rel(a)],
            coordsCopy[rel(vertex)],
            coordsCopy[rel(b)],
        ]);
        return angle;
    };

    const innerAngles = [
        angles[rel(-1)] - getAngle(-2, -1, 1),
        angles[rel(1)] - getAngle(-1, 1, 2),
    ];

    innerAngles[2] = 180 - (innerAngles[0] + innerAngles[1]);

    // Avoid degenerate triangles
    if (
        innerAngles.some(function (angle) {
            return leq(angle, 1);
        })
    ) {
        return startingPoint;
    }

    const knownSide = magnitude(
        vector(coordsCopy[rel(-1)], coordsCopy[rel(1)]),
    );

    // Returns true if the points form a counter-clockwise turn;
    // a.k.a if the point is on the left or right of the polygon.
    // This is used to determine how to adjust the point: if the point is on the left,
    // we want to add the inner angle to the outer angle, and if it's on the right,
    // we want to subtract the inner angle from the outer angle. The angle solved
    // for is then used in the polar function to determine the new point.
    const onLeft =
        sign(
            ccw(coordsCopy[rel(-1)], coordsCopy[rel(1)], coordsCopy[index]),
        ) === 1;

    // Solve for side by using the law of sines
    const side =
        (Math.sin((innerAngles[1] * Math.PI) / 180) /
            Math.sin((innerAngles[2] * Math.PI) / 180)) *
        knownSide;

    // Angle at the second vertex of the polygon
    const outerAngle = getAngleFromVertex(
        coordsCopy[rel(1)],
        coordsCopy[rel(-1)],
    );

    // Uses the length of the side of the polygon (radial coordinate)
    // and the angle between the first and second sides of the
    // polygon (angular coordinate) to determine how to adjust the point
    const offset = polar(side, outerAngle + (onLeft ? 1 : -1) * innerAngles[0]);
    return kvector.add(coordsCopy[rel(-1)], offset) satisfies vec.Vector2;
}

function boundAndSnapToSides(
    destinationPoint: vec.Vector2,
    {range, coords}: {range: [Interval, Interval]; coords: Coord[]},
    index: number,
) {
    const startingPoint = coords[index];

    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    return calculateSideSnap(
        destinationPoint,
        range,
        coords,
        index,
        startingPoint,
    ) as vec.Vector2;
}

export function calculateSideSnap(
    destinationPoint: vec.Vector2,
    range: [Interval, Interval],
    coords: Coord[],
    index: number,
    startingPoint: vec.Vector2,
) {
    // Takes the destination point and makes sure it is within the bounds of the graph
    // SnapStep is [0, 0] because we don't want to snap to the grid.
    const boundedDestinationPoint = bound({
        snapStep: [0, 0],
        range,
        point: destinationPoint,
    });

    // Gets the relative index of a point
    const rel = (j): number => {
        return (index + j + coords.length) % coords.length;
    };
    const sides = [
        [coords[rel(-1)], boundedDestinationPoint],
        [boundedDestinationPoint, coords[rel(1)]],
        [coords[rel(-1)], coords[rel(1)]],
    ].map(function (coords) {
        // @ts-expect-error - TS2345 - Argument of type 'number[]' is not assignable to parameter of type 'readonly Coord[]'. | TS2556 - A spread argument must either have a tuple type or be passed to a rest parameter.
        return magnitude(vector(...coords));
    });

    // Round the sides to left and right of the current point
    _.each([0, 1], function (j) {
        sides[j] = Math.round(sides[j]);
    });

    // Avoid degenerate triangles
    if (
        leq(sides[1] + sides[2], sides[0]) ||
        leq(sides[0] + sides[2], sides[1]) ||
        leq(sides[0] + sides[1], sides[2])
    ) {
        return startingPoint;
    }

    // Solve for angle by using the law of cosines
    // Angle at the first vertex of the polygon
    const innerAngle = lawOfCosines(sides[0], sides[2], sides[1]);

    // Angle at the second vertex of the polygon
    const outerAngle = getAngleFromVertex(coords[rel(1)], coords[rel(-1)]);

    // Returns true if the points form a counter-clockwise turn;
    // a.k.a if the point is on the left or right of the polygon.
    // This is used to determine how to adjust the point: if the point is on the left,
    // we want to add the inner angle to the outer angle, and if it's on the right,
    // we want to subtract the inner angle from the outer angle. The angle solved
    // for is then used in the polar function to determine the new point.
    const onLeft =
        sign(ccw(coords[rel(-1)], coords[rel(1)], boundedDestinationPoint)) ===
        1;

    // Uses the length of the first side of the polygon (radial coordinate)
    // and the angle between the first and second sides of the
    // polygon (angular coordinate) to determine how to adjust the point
    const offset = polar(sides[0], outerAngle + (onLeft ? 1 : -1) * innerAngle);

    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    return kvector.add(coords[rel(-1)], offset) as vec.Vector2;
}

// Returns the vector from the given point to the snap-aligned top-right
// corner of the graph.
function maxMove({snapStep, range, point}: ConstraintArgs): vec.Vector2 {
    const topRight = boundToEdgeAndSnapToGrid([Infinity, Infinity], {
        snapStep,
        range,
    });
    return vec.sub(topRight, point);
}

// Returns the vector from the given point to the snap-aligned bottom-left
// corner of the graph.
function minMove({snapStep, range, point}: ConstraintArgs): vec.Vector2 {
    const bottomLeft = boundToEdgeAndSnapToGrid([-Infinity, -Infinity], {
        snapStep,
        range,
    });
    return vec.sub(bottomLeft, point);
}

const coordsOverlap = (coords: readonly vec.Vector2[]): boolean =>
    coords.some((coord, i) =>
        coords.some((c, j) => i !== j && kvector.equal(coord, c)),
    );

function updateAtIndex<A extends any[]>(args: {
    array: A;
    index: number;
    update: (elem: A[number]) => A[number];
}): A {
    const {array, index, update} = args;
    const newValue = update(array[index]);
    return setAtIndex({array, index, newValue});
}

function setAtIndex<A extends any[]>(args: {
    array: A;
    index: number;
    newValue: A[number];
}): A {
    const {array, index, newValue} = args;
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    const copy: A = [...array] as A;
    copy[index] = newValue;
    return copy;
}
