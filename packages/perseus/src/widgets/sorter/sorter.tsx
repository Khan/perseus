import {exceedsCardLimit} from "@khanacademy/perseus-core";
import {useOnMountEffect} from "@khanacademy/wonder-blocks-core";
import * as React from "react";
import {forwardRef, useImperativeHandle, useRef, useState} from "react";

import {AnswerTile} from "../../components/drag-and-drop/answer-tile";
import {BlankComponent} from "../../components/drag-and-drop/blank";
import {ChoiceBank} from "../../components/drag-and-drop/choice-bank";
import {PerseusDndProvider} from "../../components/drag-and-drop/perseus-dnd-provider";
import {tempDndStrings} from "../../components/drag-and-drop/temp-strings";
import {isTileInBank} from "../../components/drag-and-drop/tile-placements";
import {useSpokenLabels} from "../../components/drag-and-drop/use-spoken-labels";
import {useTileMoveActions} from "../../components/drag-and-drop/use-tile-move-actions";
import UnsupportedWidgetMessage from "../../components/unsupported-widget-message";
import {useDependencies} from "../../dependencies";
import {getPromptJSON as _getPromptJSON} from "../../widget-ai-utils/sorter/sorter-ai-utils";

import {ScaleAnswerZone} from "./scale/scale-answer-zone";
import {
    getSingleRowMinWidth,
    getSorterLayout,
    getStaggeredMinWidth,
} from "./sorter-layout";
import styles from "./sorter.module.css";
import {TimelineAnswerZone} from "./timeline/timeline-answer-zone";
import {useIsNarrow} from "./use-is-narrow";

import type {MoveTarget} from "../../components/drag-and-drop/dnd-action-menu";
import type {TilePlacements} from "../../components/drag-and-drop/tile-placements";
import type {Widget, WidgetProps} from "../../types";
import type {SorterPromptJSON} from "../../widget-ai-utils/sorter/sorter-ai-utils";
import type {
    PerseusSorterWidgetOptions,
    PerseusSorterUserInput,
} from "@khanacademy/perseus-core";

type Props = WidgetProps<PerseusSorterWidgetOptions, PerseusSorterUserInput>;

// Below this width, horizontal cards get too cramped to read.
const NARROW_SORTER_WIDTH = 504;

function getBlankId(index: number): string {
    return `blank-${index}`;
}

function getTileId(index: number): string {
    return `tile-${index}`;
}

function placementsFromOrder(order: string[]): TilePlacements {
    const placements: Record<string, string> = {};
    order.forEach((_, index) => {
        placements[getBlankId(index)] = getTileId(index);
    });
    return placements;
}

const Sorter = forwardRef<Widget, Props>(function Sorter(props, ref) {
    const {options, userInput, widgetId, handleUserInput, trackInteraction} =
        props;
    const {legend} = options;

    const dependencies = useDependencies();

    // TODO: this is a hack while supporting both the new/old Sorter,
    // since the old Sorter doesn't have a separation between
    // choice bank and user input. This copies the original shuffled
    // order for the choice bank.
    const [bankOrder] = useState(() => userInput.options);

    // Where the learner has put cards (what user input is derived from)
    const [placements, setPlacements] = useState<TilePlacements>(() =>
        userInput.changed ? placementsFromOrder(userInput.options) : {},
    );

    useOnMountEffect(() => {
        dependencies.analytics.onAnalyticsEvent({
            type: "perseus:widget:rendered:ti",
            payload: {
                widgetSubType: "null",
                widgetType: "sorter",
                widgetId: widgetId,
            },
        });
    });

    const sorterRef = useRef<HTMLDivElement>(null);
    const count = options.correct.length;
    const isNarrow = useIsNarrow(sorterRef, NARROW_SORTER_WIDTH);
    const isNarrowerThanSingleRow = useIsNarrow(
        sorterRef,
        getSingleRowMinWidth(count),
    );
    const isNarrowerThanStaggered = useIsNarrow(
        sorterRef,
        getStaggeredMinWidth(count),
    );

    const blankIds = options.correct.map((_, index) => getBlankId(index));
    const layout = getSorterLayout(
        options.variant === "timeline"
            ? {
                  variant: "timeline",
                  layout: options.layout,
                  count,
                  fitsSingleRow: !isNarrowerThanSingleRow,
                  fitsStaggered: !isNarrowerThanStaggered,
              }
            : {
                  variant: "scale",
                  layout: options.layout,
                  count,
                  isNarrow,
              },
    );

    const tileIds = bankOrder.map((_, index) => getTileId(index));

    // for TeX and screen reader support
    const tileLabels = useSpokenLabels(bankOrder);

    function getTileContent(tileId: string): string {
        return bankOrder[tileIds.indexOf(tileId)];
    }

    function getTileLabel(tileId: string): string {
        return tileLabels[tileIds.indexOf(tileId)];
    }

    function getBlankLabel(blankId: string): string {
        return tempDndStrings.blankLabel({num: blankIds.indexOf(blankId) + 1});
    }

    function onPlacementsChange(next: TilePlacements) {
        setPlacements(next);

        const isComplete = blankIds.every((blankId) => next[blankId] != null);
        if (isComplete) {
            handleUserInput({
                options: blankIds.map((blankId) =>
                    getTileContent(next[blankId]),
                ),
                changed: true,
            });
        } else if (userInput.changed) {
            handleUserInput({options: userInput.options, changed: false});
        }

        trackInteraction();
    }

    const {
        handleMove,
        handleClear,
        handleDragEnd,
        firstBankMenuRef,
        placedMenuRef,
    } = useTileMoveActions({
        blankIds,
        placements,
        onPlacementsChange,
        getBlankLabel,
        getTileLabel,
    });

    useImperativeHandle(ref, () => ({
        getPromptJSON(): SorterPromptJSON {
            return _getPromptJSON(props.userInput);
        },

        /**
         * @deprecated and likely very broken API
         * [LEMS-3185] do not trust serializedState
         */
        getSerializedState(): any {
            const {userInput, options, ...rest} = props;
            return {
                ...rest,
                ...options,
                changed: userInput.changed,
                options: userInput.options,
            };
        },
    }));

    function getMoveTargets(fromBlankId?: string): MoveTarget[] {
        return blankIds
            .filter((blankId) => blankId !== fromBlankId)
            .map((blankId) => ({id: blankId, label: getBlankLabel(blankId)}));
    }

    if (exceedsCardLimit(options.correct)) {
        return (
            <UnsupportedWidgetMessage
                widgetType="sorter"
                widgetSubType="null"
                widgetId={widgetId}
                reason="exceeds-card-limit"
            />
        );
    }

    const bankTiles = tileIds.filter((tileId) =>
        isTileInBank(placements, tileId, 1),
    );

    const blanks = blankIds.map((blankId) => {
        const tileId = placements[blankId];
        return (
            <BlankComponent
                key={blankId}
                blankId={blankId}
                displayType="normal"
            >
                {tileId != null && (
                    <AnswerTile
                        tileId={tileId}
                        fromBlankId={blankId}
                        content={getTileContent(tileId)}
                        label={getTileLabel(tileId)}
                        moveTargets={getMoveTargets(blankId)}
                        onMove={(targetId) =>
                            handleMove({tileId, fromBlankId: blankId}, targetId)
                        }
                        clearFromLabel={getBlankLabel(blankId)}
                        onClear={() => handleClear(blankId)}
                        menuRef={placedMenuRef(blankId)}
                        fillsBlank={true}
                    />
                )}
            </BlankComponent>
        );
    });

    const answerZone =
        options.variant === "timeline" && legend != null ? (
            <TimelineAnswerZone
                legend={legend}
                layout={layout}
                blanks={blanks}
            />
        ) : (
            <ScaleAnswerZone legend={legend} layout={layout} blanks={blanks} />
        );

    return (
        <PerseusDndProvider onDragEnd={handleDragEnd}>
            <div ref={sorterRef} className={styles.sorter}>
                {answerZone}
                <ChoiceBank label={tempDndStrings.choices}>
                    {bankTiles.map((tileId, index) => (
                        <AnswerTile
                            key={tileId}
                            tileId={tileId}
                            content={getTileContent(tileId)}
                            label={getTileLabel(tileId)}
                            moveTargets={getMoveTargets()}
                            onMove={(targetId) =>
                                handleMove({tileId}, targetId)
                            }
                            menuRef={index === 0 ? firstBankMenuRef : undefined}
                        />
                    ))}
                </ChoiceBank>
            </div>
        </PerseusDndProvider>
    );
});

export default Sorter;
