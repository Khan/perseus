import * as React from 'react';

/**
 * Determines the color and icon of the banner.
 */
export type BannerKind =
    /**
     * Color blue, circle 'i' icon. This is the default.
     */
    | 'info'
    /**
     * Color green, smiley icon
     */
    | 'success'
    /**
     * Color gold, triangle exclamation-point icon
     */
    | 'warning'
    /**
     * Color red, circle exclamation-point icon
     */
    | 'critical';

/**
 * Determines the edge style of the Banner.
 */
export type BannerLayout =
    /**
     * Renders a rounded rectangle, usually for when banner is used as an inset
     * element on a screen (e.g., the SOT card) that appears to be floating
     */
    | 'floating'
    /**
     * Renders a full-width banner, with no rounded corners.
     */
    | 'full-width';

type ActionTriggerBase = {
    title: string;
};

type ActionTriggerWithButton = ActionTriggerBase & {
    onPress: () => void;
};

// NOTE (Lilli): Not supported in mobile at this time
/*
type ActionTriggerWithLink = {
    ... ActionTriggerBase,
    href: string;
    onPress?: () => void;
};
*/

// NOTE: Custom actions are discouraged and should only be used as a last resort!**
// There are a number of other props that Buttons and Links may have that are not currently
// supported by the \`actions\` prop in Banner. These would require the use of custom actions.
// If it is absolutely necessary to have a custom action, it can be  done by passing in an object
// into the \`actions\` prop array that has \`type:"custom"\`, and your desired element in the
// \`node\` field. Here is an example of a case where the built-in actions may not be enough -
// a button with a \`spinner\` prop would need a custom implementation here.`,

type ActionTriggerCustom = {
    type: 'custom';
    node: React.ReactElement<any>;
};

export type ActionTrigger =
    | ActionTriggerWithButton
    /*| ActionTriggerWithLink*/
    | ActionTriggerCustom;

export type Props = {
    kind?: BannerKind;
    layout: BannerLayout;
    /**
     * Text on the banner (LabelSmall) or a node if you want something different
     */
    text: string | React.ReactNode;
    /**
     * Inline-style buttons that appear to the right of the text
     */
    actions?: Array<ActionTrigger>;
    /**
     * If present, the 'X' dismiss button is on right side, if not, no button appears
     */
    onDismiss?: () => unknown;
};
