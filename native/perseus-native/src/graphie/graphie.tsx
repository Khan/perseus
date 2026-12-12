import * as React from "react";
import {StyleSheet, Text, View} from "react-native";

import {TeXMath} from "../math/tex-math";
import {colors, typography} from "../ui/theme";

import {
    getGraphieUrls,
    getLabelOffset,
    getLabelRotation,
    getSvgSize,
    graphPointToPixels,
    loadGraphie,
} from "./graphie-data";
import {GraphieSvg} from "./graphie-svg";

import type {GraphieData, GraphieLabel} from "./graphie-data";

type Props = {
    /** The `web+graphie://` URL. */
    readonly url: string;
    readonly alt?: string;
    /** The size to draw it at, when content gives one; else the SVG's. */
    readonly size?: {readonly width: number; readonly height: number};
};

/** Graphie labels' padding, in pixels at full size, as on the web. */
const LABEL_PADDING = 7;

type State =
    | {readonly status: "loading"}
    | {readonly status: "failed"}
    | {
          readonly status: "loaded";
          readonly svg: string;
          readonly data: GraphieData | null;
      };

/**
 * A graphie: its SVG background, with its labels on top, placed from the
 * graph coordinates in its data file. It shrinks to fit narrower screens,
 * labels and all, as web graphies do.
 *
 * The labels are views over the drawing for now. Once math-blocks
 * #1519 to #1522 land, they can be drawn into the same canvas.
 */
export function Graphie({url, alt, size}: Props) {
    const [state, setState] = React.useState<State>({status: "loading"});
    const [available, setAvailable] = React.useState<number | null>(null);

    React.useEffect(() => {
        let cancelled = false;
        setState({status: "loading"});
        loadGraphie(url).then(
            (loaded) => {
                if (!cancelled) {
                    setState({status: "loaded", ...loaded});
                }
            },
            () => {
                if (!cancelled) {
                    setState({status: "failed"});
                }
            },
        );
        return () => {
            cancelled = true;
        };
    }, [url]);

    const natural =
        size ?? (state.status === "loaded" ? getSvgSize(state.svg) : null);
    const scale =
        natural != null && available != null
            ? Math.min(1, available / natural.width)
            : 1;
    const width = natural == null ? 0 : natural.width * scale;
    const data = state.status === "loaded" ? state.data : null;
    const height = natural == null ? 0 : natural.height * scale;

    return (
        <View
            style={styles.outer}
            onLayout={(e) => setAvailable(e.nativeEvent.layout.width)}
        >
            <View
                role="img"
                aria-label={alt}
                testID="graphie"
                style={[
                    natural == null
                        ? styles.unknownSize
                        : {
                              width: natural.width,
                              maxWidth: "100%",
                              aspectRatio: natural.width / natural.height,
                          },
                    state.status === "loaded" ? null : styles.placeholder,
                ]}
            >
                {state.status === "loaded" && natural != null && available ? (
                    <>
                        <GraphieSvg
                            svg={state.svg}
                            url={getGraphieUrls(url).svg}
                            width={width}
                            height={height}
                        />
                        {data?.labels.map((label, i) => (
                            <Label
                                key={i}
                                label={label}
                                range={data.range}
                                width={width}
                                height={height}
                                naturalWidth={natural.width}
                            />
                        ))}
                    </>
                ) : state.status === "failed" ? (
                    <Text style={styles.failed}>
                        {`Graphie couldn't load: ${alt || url}`}
                    </Text>
                ) : null}
            </View>
        </View>
    );
}

function Label({
    label,
    range,
    width,
    height,
    naturalWidth,
}: {
    label: GraphieLabel;
    range: GraphieData["range"];
    width: number;
    height: number;
    naturalWidth: number;
}) {
    const [measured, setMeasured] = React.useState<{
        width: number;
        height: number;
    } | null>(null);
    const scale = width / naturalWidth;
    const [x, y] = graphPointToPixels(label.coordinates, range, width, height);
    const [dx, dy] =
        measured == null
            ? [0, 0]
            : getLabelOffset(label.alignment, measured.width, measured.height);
    const fontSize = typography.fontSize * scale;
    const color = label.style?.color ?? colors.text;
    const bold = label.style?.["font-weight"] === "bold";
    const rotation = getLabelRotation(label.style?.transform);
    return (
        <View
            aria-hidden
            onLayout={(e) => {
                const {width: w, height: h} = e.nativeEvent.layout;
                if (measured?.width !== w || measured?.height !== h) {
                    setMeasured({width: w, height: h});
                }
            }}
            style={[
                styles.label,
                {
                    left: x + dx,
                    top: y + dy,
                    padding: LABEL_PADDING * scale,
                    // Hidden until it's measured and in place.
                    opacity: measured == null ? 0 : 1,
                },
                // Turned about its centre, as CSS turns it on the web.
                rotation === 0
                    ? null
                    : {transform: [{rotate: `${rotation}deg`}]},
            ]}
        >
            {label.typesetAsMath ? (
                <TeXMath
                    tex={label.content}
                    fontSize={fontSize * typography.mathScale}
                    color={color}
                />
            ) : (
                <Text
                    style={{
                        fontSize,
                        color,
                        fontFamily: bold
                            ? typography.fontFamily.bold
                            : typography.fontFamily.regular,
                        fontWeight: bold ? "bold" : "normal",
                    }}
                >
                    {label.content}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    outer: {alignSelf: "stretch", alignItems: "flex-start"},
    unknownSize: {width: "100%", aspectRatio: 4 / 3},
    placeholder: {
        backgroundColor: colors.offWhite,
        borderColor: colors.faintBorder,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 8,
    },
    failed: {color: colors.subtle, fontSize: 13, textAlign: "center"},
    label: {position: "absolute"},
});
