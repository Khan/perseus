import {actions, isUnlimitedGraphState} from "@khanacademy/perseus-graph-logic";

import {hasFocusVisible} from "../graphs/polygon";

import type {InteractiveGraphState} from "../types";
import type {InteractiveGraphAction} from "@khanacademy/perseus-graph-logic";
import type * as React from "react";

export function handleFocusEvent(
    event: React.FocusEvent,
    state: InteractiveGraphState,
    dispatch: (action: InteractiveGraphAction) => unknown,
) {
    if (isUnlimitedGraphState(state)) {
        if (
            event.target.classList.contains("mafs-graph") &&
            state.interactionMode === "mouse" &&
            // Only invite keyboard interaction when the focus is keyboard-driven
            // (`:focus-visible`). A pointer press on a non-focusable drag hitbox
            // (e.g. the polygon body) bubbles focus up to `.mafs-graph`; without
            // this guard that surfaces the invitation overlay mid-drag.
            hasFocusVisible(event.target)
        ) {
            dispatch(actions.global.changeKeyboardInvitationVisibility(true));
        }
    }
}

export function handleBlurEvent(
    _event: React.FocusEvent,
    state: InteractiveGraphState,
    dispatch: (action: InteractiveGraphAction) => unknown,
) {
    if (isUnlimitedGraphState(state)) {
        dispatch(actions.global.changeKeyboardInvitationVisibility(false));
    }
}

export function handleKeyboardEvent(
    event: React.KeyboardEvent,
    state: InteractiveGraphState,
    dispatch: (action: InteractiveGraphAction) => unknown,
) {
    if (isUnlimitedGraphState(state)) {
        if (event.key === "Backspace" || event.key === "Delete") {
            // NOTE(benchristel): Checking classList here is a hack to prevent
            // points from being deleted if the user presses the backspace key
            // while the whole graph is focused. Instead of doing this, we
            // should move the keyboard event handler to the movable point
            // handle element.
            if (
                document.activeElement?.classList.contains(
                    "movable-point__focusable-handle",
                )
            ) {
                // Only allow delete if type is point or a polygon that is open.
                if (
                    state.type === "point" ||
                    (state.type === "polygon" && !state.closedPolygon)
                ) {
                    dispatch(actions.global.deleteIntent());
                }
            }

            // After removing a point blur
            // It would be nice if this could focus on the graph but doing so
            // would trigger the message to prompt a learner to enter keyboard mode
            // eslint-disable-next-line no-restricted-syntax
            (document.activeElement as HTMLElement).blur();
        } else if (event.shiftKey && event.key === "Enter") {
            dispatch(actions.global.changeInteractionMode("keyboard"));
        } else if (state.interactionMode === "keyboard" && event.key === "a") {
            dispatch(actions.pointGraph.addPoint([0, 0]));
        }
    }
}

// Returns a space-separated string like "foo bar" given several optional
// string IDs. If all args are falsy, returns undefined.
export function describedByIds(
    ...args: Array<string | false | 0 | null | undefined>
): string | undefined {
    return args.filter(Boolean).join(" ") || undefined;
}
