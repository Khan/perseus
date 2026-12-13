import * as React from "react";
import {Image} from "react-native";

import {PROTRACTOR_IMAGE_URL, PROTRACTOR_SIZE} from "./protractor";

/** The web's protractor image, which the browser draws itself. */
export function ProtractorImage() {
    const [width, height] = PROTRACTOR_SIZE;
    return (
        <Image source={{uri: PROTRACTOR_IMAGE_URL}} style={{width, height}} />
    );
}
