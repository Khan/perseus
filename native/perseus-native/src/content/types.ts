import type * as React from "react";

/** A node of pure-markdown's tree. */
export type MarkdownNode = {
    readonly type: string;
    readonly [key: string]: any;
};

/** Image sizes by URL, as in a PerseusRenderer's `images`. */
export type ImageSizes = Readonly<
    Record<string, {readonly width: number; readonly height: number}>
>;

/** What the content renderer needs from the renderer around it. */
export type ContentContext = {
    /** Returns the widget for a `[[☃ type id]]` placeholder. */
    readonly renderWidget: (id: string, type: string) => React.ReactNode;
    /** Whether a widget type sits in a line of text, like a dropdown. */
    readonly isWidgetInline: (type: string) => boolean;
    readonly images: ImageSizes;
    readonly fontSize: number;
    readonly lineHeight: number;
    readonly color: string;
    /**
     * Where block math sits: centred, as in a question, or at the start,
     * as in a radio choice, where it stands for a short answer.
     */
    readonly blockMathAlign: "center" | "start";
    /** Where lines of text sit, such as centred for an image's title. */
    readonly textAlign: "start" | "center";
};
