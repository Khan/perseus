import * as React from 'react';
import {View} from 'react-native';
// Perseus Native change: direct imports, not the '../index' barrel, which
// would make a require cycle.
import Button from '../Button';
import Icon from '../Icon';
import {LabelSmall, DefaultTheme, Spacing} from '../core';
import {useTheme} from '../core/use-theme';
import type {ActionTrigger, BannerKind, Props} from './types';
import IconButton from '../IconButton';

const colorForKind = (kind: BannerKind) => {
    switch (kind) {
        case 'info':
            return DefaultTheme.banners.blue;
        case 'success':
            return DefaultTheme.banners.green;
        case 'warning':
            return DefaultTheme.banners.gold;
        case 'critical':
            return DefaultTheme.banners.red;
        default:
            return DefaultTheme.banners.blue;
    }
};

const renderActions = (actions: Array<ActionTrigger>) => {
    return actions?.filter(Boolean).map((action: ActionTrigger, i: number) =>
        'type' in action ? (
            <View style={styles.actionButton} key={`custom-action-${i}`}>
                {action.node}
            </View>
        ) : (
            [
                <View style={styles.actionButton} key={action.title}>
                    <Button
                        kind={'inline'}
                        size={'small'}
                        title={action.title}
                        accessibilityLabel={action.title}
                        onPress={action.onPress}
                    />
                </View>,
            ]
        ),
    );
};

const Banner = (props: Props): React.ReactElement => {
    const theme = useTheme();
    return (
        <View
            style={[
                styles.containerOuter,
                props.layout === 'full-width'
                    ? {borderRadius: 0}
                    : {borderRadius: 4},
                {
                    borderStartColor: colorForKind(props.kind ?? 'info'),
                    backgroundColor: theme.chrome.backgroundPrimary,
                },
            ]}
        >
            <View
                style={[
                    styles.backgroundColor,
                    props.layout === 'full-width'
                        ? {borderRadius: 0}
                        : {borderTopEndRadius: 4, borderBottomEndRadius: 4},
                    {backgroundColor: colorForKind(props.kind ?? 'info')},
                ]}
            />
            <View style={styles.containerInner}>
                <Icon
                    icon={props.kind ? props.kind : 'info'}
                    style={styles.icon}
                />
                <View style={styles.labelAndActionButtonsContainer}>
                    <View
                        style={[
                            styles.labelContainer,
                            // With no action buttons, the label is the lone
                            // child of a `flexWrap` row, where a single
                            // oversized item won't shrink — so long text
                            // overflows instead of wrapping. Letting it fill the
                            // row bounds its width so the text wraps. (When there
                            // ARE actions, the second child makes wrapping work,
                            // and we must leave the tuned layout alone.)
                            !props.actions && styles.labelContainerNoActions,
                        ]}
                    >
                        <LabelSmall>{props.text}</LabelSmall>
                    </View>
                    {props.actions && (
                        <View style={styles.actionButtonsContainer}>
                            {renderActions(props.actions)}
                        </View>
                    )}
                </View>
                {props.onDismiss ? (
                    <IconButton
                        style={styles.dismiss}
                        icon={'dismiss'}
                        onPress={props.onDismiss}
                        kind={'tertiary'}
                    />
                ) : null}
            </View>
        </View>
    );
};

// Note (Lilli): All of the 'spacing'-denoted paddings/margins have been tediously and meticulously
// worked out to keep the correct spacing when the action buttons wrap or don't wrap, or the
// text gets too close to the actions, or if the action buttons are there, or if the dismiss X is
// there, and so on, so be careful if ever changing these, test all conditions against the designs.
// Well, they shouldn't be getting changed unless design wants them changed, but if they do, those
// are the different use cases to consider/test.
// TODO (Lilli, MOB-4611): Add snapshot tests to help here
const styles = {
    containerOuter: {
        // `flexGrow: 1` (not `flex: 1`): `flex: 1` forces `flexBasis: 0`, which
        // makes the banner collapse to `minHeight` inside a plain (non-scrolling)
        // View and clip wrapped text. `flexGrow` keeps the fill-when-there's-room
        // behavior but lets the banner size to its content otherwise.
        flexGrow: 1,
        justifyContent: 'center',
        minHeight: 56,
        borderLeftWidth: Spacing.xxSmall_6,
    },
    containerInner: {
        flexDirection: 'row',
        padding: Spacing.xSmall_8, // Note (Lilli, spacing): See comment above
    },
    backgroundColor: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        opacity: 0.08,
    },
    icon: {
        marginVertical: Spacing.xSmall_8, // Note (Lilli, spacing): See comment above

        // NOTE (Lilli): This is 2 (was 8), because Design wanted 16px from the *left* edge of
        // the parent container's "thick, darker leftBorder", which is 6px wide. (Parent also
        // has 8px padding, so total is 16 from the left edge.)
        marginStart: Spacing.xxxxSmall_2, // Note (Lilli, spacing): See comment above
        alignSelf: 'flex-start',
    },
    labelAndActionButtonsContainer: {
        flex: 1,
        flexDirection: 'row',
        alignContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'space-between', // Note (Lilli, spacing): See comment above
        marginHorizontal: Spacing.xSmall_8, // Note (Lilli, spacing): See comment above
    },
    labelContainer: {
        flexShrink: 1,
        margin: Spacing.xSmall_8, // Note (Lilli, spacing): See comment above
    },
    // Combined with labelContainer's flexShrink, this is `flex: 1` (without the
    // shorthand) so the lone label fills the row and its text wraps.
    labelContainerNoActions: {
        flexGrow: 1,
        flexBasis: 0,
    },
    actionButtonsContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginVertical: Spacing.xSmall_8, // Note (Lilli, spacing): See comment above
    },
    actionButton: {
        marginHorizontal: Spacing.xSmall_8, // Note (Lilli, spacing): See comment above
    },
    dismiss: {
        flexShrink: 1,
        height: 40, // Note (Lilli, spacing): See comment above
        width: 40, // Note (Lilli, spacing): See comment above
        justifyContent: 'center',
        alignItems: 'center',
    },
} as const;

export default Banner;
