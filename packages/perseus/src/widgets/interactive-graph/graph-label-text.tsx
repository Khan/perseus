import * as React from "react";

import {useJiptText} from "../../components/use-jipt-text";
import {getDependencies} from "../../dependencies";
import {replaceOutsideTeX} from "../../util/math-only-parser";

type GraphLabelTextProps = {
    labelText: string;
};

export default function GraphLabelText({labelText}: GraphLabelTextProps) {
    const {displayText, isAwaitingTranslation, jiptRegistryIndex} =
        useJiptText(labelText);
    const {TeX} = getDependencies();

    if (isAwaitingTranslation) {
        return (
            <span
                key={jiptRegistryIndex}
                data-perseus-component-index={jiptRegistryIndex ?? undefined}
            >
                {displayText}
            </span>
        );
    }
    return <TeX>{replaceOutsideTeX(displayText)}</TeX>;
}
