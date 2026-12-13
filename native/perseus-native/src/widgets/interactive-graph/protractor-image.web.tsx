import * as React from "react";

import {ThemedImage} from "../../ui/themed-image";

import {PROTRACTOR_IMAGE_URL, PROTRACTOR_SIZE} from "./protractor";

/**
 * The web's protractor image, which the browser draws itself, inverted in
 * dark mode as web Perseus inverts SVG images.
 */
export function ProtractorImage() {
    const [width, height] = PROTRACTOR_SIZE;
    return <ThemedImage url={PROTRACTOR_IMAGE_URL} style={{width, height}} />;
}
