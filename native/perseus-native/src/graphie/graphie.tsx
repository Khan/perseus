import * as React from "react";
import {Text, View} from "react-native";

import {invertsInDarkMode} from "../ui/dark-images";
import {createThemedStyles, usePerseusTheme} from "../ui/theme";

import {getGraphieUrls, getSvgSize, loadGraphie} from "./graphie-data";
import {GraphieDrawing} from "./graphie-drawing";
import {useGraphieLabels} from "./use-graphie-labels";

import type {GraphieData} from "./graphie-data";

type Props = {
    /** The `web+graphie://` URL. */
    readonly url: string;
    readonly alt?: string;
    /** The size to draw it at, when content gives one; else the SVG's. */
    readonly size?: {readonly width: number; readonly height: number};
};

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
 * On phones the SVG and labels are drawn in one Skia canvas; see
 * `GraphieDrawing` for the web. The labels aren't read out on their own:
 * the graphie is one image, described by its alt text.
 */
export function Graphie({url, alt, size}: Props) {
    const styles = useStyles();
    const {scheme} = usePerseusTheme();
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
    const labels = useGraphieLabels(data, width, height, scale);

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
                        <GraphieDrawing
                            svg={state.svg}
                            url={getGraphieUrls(url).svg}
                            width={width}
                            height={height}
                            labels={labels}
                            invert={scheme === "dark" && invertsInDarkMode(url)}
                        />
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

const useStyles = createThemedStyles((colors) => ({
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
}));
