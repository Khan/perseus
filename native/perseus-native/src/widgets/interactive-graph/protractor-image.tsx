import {
    Canvas,
    ColorMatrix,
    Group,
    ImageSVG,
    Paint,
    Skia,
} from "@shopify/react-native-skia";
import * as React from "react";

import {DARK_IMAGE_COLOR_MATRIX} from "../../ui/dark-images";
import {usePerseusTheme} from "../../ui/theme";

import {PROTRACTOR_IMAGE_URL, PROTRACTOR_SIZE} from "./protractor";

let protractorSvg: Promise<string> | null = null;

/** The protractor's SVG, fetched once for every graph. */
function loadProtractorSvg(): Promise<string> {
    if (protractorSvg == null) {
        protractorSvg = fetch(PROTRACTOR_IMAGE_URL).then((response) => {
            if (!response.ok) {
                throw new Error(`Protractor SVG ${response.status}`);
            }
            return response.text();
        });
        // A failed load can be tried again.
        protractorSvg.catch(() => {
            protractorSvg = null;
        });
    }
    return protractorSvg;
}

/**
 * The web's protractor image, drawn by Skia's SVG module, at its full
 * size, and inverted in dark mode as web Perseus inverts SVG images.
 * Nothing shows until it loads, or if it can't.
 */
export function ProtractorImage() {
    const {scheme} = usePerseusTheme();
    const [svg, setSvg] = React.useState<string | null>(null);
    React.useEffect(() => {
        let cancelled = false;
        loadProtractorSvg().then(
            (text) => {
                if (!cancelled) {
                    setSvg(text);
                }
            },
            () => {},
        );
        return () => {
            cancelled = true;
        };
    }, []);
    const dom = React.useMemo(
        () => (svg == null ? null : Skia.SVG.MakeFromString(svg)),
        [svg],
    );
    const [width, height] = PROTRACTOR_SIZE;
    return (
        <Canvas style={{width, height}}>
            {dom == null ? null : (
                <Group
                    layer={
                        scheme === "dark" ? (
                            <Paint>
                                <ColorMatrix
                                    matrix={[...DARK_IMAGE_COLOR_MATRIX]}
                                />
                            </Paint>
                        ) : undefined
                    }
                >
                    <ImageSVG
                        svg={dom}
                        x={0}
                        y={0}
                        width={width}
                        height={height}
                    />
                </Group>
            )}
        </Canvas>
    );
}
