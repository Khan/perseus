import classNames from "classnames";
import * as React from "react";

import {LegendBar} from "../legend/legend-bar/legend-bar";
import {LegendLabel} from "../legend/legend-label/legend-label";

import styles from "./timeline-answer-zone.module.css";

import type {SorterLayout} from "../sorter-layout";
import type {
    SorterLegend,
    SorterLegendPosition,
} from "@khanacademy/perseus-core";

export function TimelineAnswerZone(props: {
    legend: SorterLegend;
    layout: SorterLayout;
    blanks: React.ReactElement[];
}) {
    const {legend, layout, blanks} = props;

    if (layout === "vertical") {
        return <VerticalTimeline legend={legend} blanks={blanks} />;
    }

    const isStaggered = layout === "staggered";
    const labelSide: SorterLegendPosition = isStaggered
        ? "below"
        : legend.position;

    // grid column tracks for the CSS grid
    // one per blank for single line layout
    // n+1 for staggered (dual line layout):
    // [   A   ]       [   C   ]
    //     |               |
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━
    //             |
    //         [   B   ]
    // |  1  |  2  |  3  |  4  |
    const tracks = isStaggered ? blanks.length + 1 : blanks.length;

    function getBlankSide(index: number): SorterLegendPosition {
        if (isStaggered) {
            return index % 2 === 0 ? "above" : "below";
        }
        return labelSide === "above" ? "below" : "above";
    }

    return (
        <div
            className={classNames(
                styles.timeline,
                isStaggered && styles.staggered,
            )}
            style={{gridTemplateColumns: `repeat(${tracks}, 1fr)`}}
        >
            {labelSide === "above" && (
                <TimelineLabels legend={legend} side={labelSide} />
            )}
            <ol aria-label={legend.ariaLabel} className={styles.list}>
                {blanks.map((blank, index) => (
                    <li
                        key={blank.key}
                        className={classNames(
                            styles.item,
                            styles[getBlankSide(index)],
                        )}
                        style={
                            isStaggered
                                ? {gridColumn: `${index + 1} / span 2`}
                                : undefined
                        }
                    >
                        {blank}
                    </li>
                ))}
            </ol>
            <div className={styles.line}>
                <LegendBar
                    orientation="horizontal"
                    startCap={legend.startCap}
                    endCap={legend.endCap}
                />
            </div>
            {labelSide === "below" && (
                <TimelineLabels legend={legend} side={labelSide} />
            )}
        </div>
    );
}

function VerticalTimeline(props: {
    legend: SorterLegend;
    blanks: React.ReactElement[];
}) {
    const {legend, blanks} = props;

    return (
        <div className={styles.vertical}>
            <LegendBar
                orientation="vertical"
                startCap={legend.startCap}
                endCap={legend.endCap}
            />
            <div className={styles.verticalColumn}>
                {legend.startLabel && (
                    <LegendLabel content={legend.startLabel} />
                )}
                <ol
                    aria-label={legend.ariaLabel}
                    className={styles.verticalList}
                >
                    {blanks.map((blank) => (
                        <li key={blank.key} className={styles.item}>
                            {blank}
                        </li>
                    ))}
                </ol>
                {legend.endLabel && <LegendLabel content={legend.endLabel} />}
            </div>
        </div>
    );
}

function TimelineLabels(props: {
    legend: SorterLegend;
    side: SorterLegendPosition;
}) {
    const {legend, side} = props;

    if (!legend.startLabel && !legend.endLabel) {
        return null;
    }

    return (
        <div className={classNames(styles.labels, styles[side])}>
            {legend.startLabel && (
                <div className={styles.startLabel}>
                    <LegendLabel content={legend.startLabel} />
                </div>
            )}
            {legend.endLabel && (
                <div className={styles.endLabel}>
                    <LegendLabel content={legend.endLabel} />
                </div>
            )}
        </div>
    );
}
