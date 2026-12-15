import classNames from "classnames";
import * as React from "react";

import {LegendBar} from "../legend/legend-bar/legend-bar";
import {LegendLabel} from "../legend/legend-label/legend-label";

import styles from "./scale-answer-zone.module.css";

import type {SorterLayout} from "../sorter-layout";
import type {
    SorterLegend,
    SorterLegendPosition,
} from "@khanacademy/perseus-core";

export function ScaleAnswerZone(props: {
    layout: SorterLayout;
    blanks: React.ReactElement[];
    legend?: SorterLegend;
}) {
    const {legend, layout, blanks} = props;

    const blankList = (
        <ol
            aria-label={legend?.ariaLabel}
            className={classNames(
                styles.blanks,
                layout === "vertical" && styles.vertical,
            )}
        >
            {blanks.map((blank) => (
                <li key={blank.key} className={styles.blankItem}>
                    {blank}
                </li>
            ))}
        </ol>
    );

    if (legend == null) {
        return blankList;
    }

    if (layout === "vertical") {
        return (
            <div className={classNames(styles.answerZone, styles.vertical)}>
                <LegendBar
                    orientation="vertical"
                    startCap={legend.startCap}
                    endCap={legend.endCap}
                />
                <div className={styles.verticalColumn}>
                    {legend.startLabel && (
                        <LegendLabel content={legend.startLabel} />
                    )}
                    {blankList}
                    {legend.endLabel && (
                        <LegendLabel content={legend.endLabel} />
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className={styles.answerZone}>
            {legend.position === "above" && (
                <HorizontalLegend legend={legend} position="above" />
            )}
            {blankList}
            {legend.position === "below" && (
                <HorizontalLegend legend={legend} position="below" />
            )}
        </div>
    );
}

// The labels sit on the side of the bar away from the blanks.
function HorizontalLegend(props: {
    legend: SorterLegend;
    position: SorterLegendPosition;
}) {
    const {legend, position} = props;
    const hasLabels = !!(legend.startLabel || legend.endLabel);

    const labels = hasLabels && (
        <div className={styles.horizontalLabels}>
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

    return (
        <div className={styles.horizontalLegend}>
            {position === "above" && labels}
            <LegendBar
                orientation="horizontal"
                startCap={legend.startCap}
                endCap={legend.endCap}
            />
            {position === "below" && labels}
        </div>
    );
}
