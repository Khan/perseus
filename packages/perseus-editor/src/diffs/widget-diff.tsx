import * as React from "react";

import ImageWidgetDiff from "./image-widget-diff";
import DiffEntry from "./shared/diff-entry";
import performDiff from "./shared/widget-diff-performer";

import type {ImageWidget, PerseusWidget} from "@khanacademy/perseus-core";

type WidgetDiffProps = {
    after: PerseusWidget | undefined;
    before: PerseusWidget | undefined;
    title: string;
    type: PerseusWidget["type"] | undefined;
};

function WidgetDiff(props: WidgetDiffProps) {
    const {after, before, title, type} = props;

    // If before or after is undefined, pass an empty object to performDiff.
    const diff = performDiff(before ? before : {}, after ? after : {});
    return (
        <>
            <div className="diff-header">{title}</div>
            <div className="diff-header">{title}</div>
            <div className="diff-body">
                {type === "image" && (
                    <ImageWidgetDiff
                        // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
                        before={before as ImageWidget | undefined}
                        // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
                        after={after as ImageWidget | undefined}
                    />
                )}
                <DiffEntry entry={diff} />
            </div>
        </>
    );
}

export default WidgetDiff;
