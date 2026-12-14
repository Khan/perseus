import classNames from "classnames";
import * as React from "react";

import {LegendBar} from "../legend/legend-bar/legend-bar";
import {LegendLabel} from "../legend/legend-label/legend-label";

import styles from "./timeline-answer-zone.module.css";

import type {SorterLegend} from "@khanacademy/perseus-core";

type Side = "above" | "below";

export function TimelineAnswerZone(props: {
    legend: SorterLegend;
    blanks: React.ReactElement[];
}) {
    const {legend, blanks} = props;
    const labelSide: Side = legend.position;
    const blankSide: Side = labelSide === "above" ? "below" : "above";

    return (
        <div
            className={styles.timeline}
            style={{gridTemplateColumns: `repeat(${blanks.length}, 1fr)`}}
        >
            {labelSide === "above" && (
                <TimelineLabels legend={legend} side={labelSide} />
            )}
            <ol aria-label={legend.ariaLabel} className={styles.list}>
                {blanks.map((blank) => (
                    <li
                        key={blank.key}
                        className={classNames(styles.item, styles[blankSide])}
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

function TimelineLabels(props: {legend: SorterLegend; side: Side}) {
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
