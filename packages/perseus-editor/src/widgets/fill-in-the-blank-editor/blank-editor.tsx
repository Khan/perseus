import {AccordionSection} from "@khanacademy/wonder-blocks-accordion";
import {OptionItem, SingleSelect} from "@khanacademy/wonder-blocks-dropdown";
import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";
import {border, semanticColor} from "@khanacademy/wonder-blocks-tokens";
import {StyleSheet} from "aphrodite";
import * as React from "react";

import styles from "./fill-in-the-blank-editor.module.css";

import type {PerseusFillInTheBlankTile} from "@khanacademy/perseus-core";

type Props = {
    /** The blank's position in the content, counting from 0. */
    index: number;
    /** UUID referencing the correct answer tile. */
    correctId: string;
    tiles: PerseusFillInTheBlankTile[];
    editingDisabled: boolean;
    onCorrectIdChange: (correctId: string) => void;
};

function getChoiceName(tile: PerseusFillInTheBlankTile, index: number) {
    return (
        tile.content.trim() ||
        tile.label.trim() ||
        `Choice ${index + 1} [empty]`
    );
}

export function BlankEditor({
    index,
    correctId,
    tiles,
    editingDisabled,
    onCorrectIdChange,
}: Props) {
    // A blank can point at a choice that was since removed. Show it as unset
    // rather than as a value the select has no option for.
    const correctIndex = tiles.findIndex((tile) => tile.id === correctId);
    const selectedValue = correctIndex === -1 ? "" : correctId;

    // Start collapsed so a long list of blanks stays scannable, except for a
    // blank that still needs an answer.
    const [expanded, setExpanded] = React.useState(selectedValue === "");

    // Named by position, like the renderer's blank labels.
    const blankName = `Blank ${index + 1}`;
    const header =
        correctIndex === -1
            ? blankName
            : `${blankName}: ${getChoiceName(tiles[correctIndex], correctIndex)}`;

    return (
        // Styled to look like the title bar and settings of any other widget.
        <AccordionSection
            // A string header would get WB's large heading typography, so
            // pass an element to size the text like the widget titles.
            header={<span className={styles.blankTitle}>{header}</span>}
            // Nested under the editor's "Blanks" heading (an h3).
            tag="h4"
            caretPosition="start"
            expanded={expanded}
            onToggle={setExpanded}
            style={accordionStyles.container}
            headerStyle={[
                accordionStyles.header,
                !expanded && accordionStyles.headerCollapsed,
            ]}
        >
            <div className={styles.blankContent}>
                <LabeledField
                    label="Correct answer"
                    description={
                        tiles.length === 0
                            ? "Add a choice below first."
                            : undefined
                    }
                    field={
                        <SingleSelect
                            placeholder="Select a choice"
                            selectedValue={selectedValue}
                            onChange={onCorrectIdChange}
                            disabled={editingDisabled || tiles.length === 0}
                        >
                            {tiles.map((tile, index) => (
                                <OptionItem
                                    key={tile.id}
                                    value={tile.id}
                                    label={getChoiceName(tile, index)}
                                />
                            ))}
                        </SingleSelect>
                    }
                />
            </div>
        </AccordionSection>
    );
}

// TODO(PER-3686): Use CSS modules after Wonder Blocks styles
// are moved to a different layer.
const accordionStyles = StyleSheet.create({
    container: {
        borderRadius: border.radius.radius_040,
    },
    header: {
        backgroundColor: semanticColor.core.background.neutral.subtle,
        borderStartStartRadius: border.radius.radius_040,
        borderStartEndRadius: border.radius.radius_040,
        borderEndStartRadius: 0,
        borderEndEndRadius: 0,
    },
    headerCollapsed: {
        borderEndStartRadius: border.radius.radius_040,
        borderEndEndRadius: border.radius.radius_040,
    },
});
