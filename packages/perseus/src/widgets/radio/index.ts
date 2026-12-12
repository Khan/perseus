import {getRadioStartUserInput} from "@khanacademy/perseus-core";

import Radio from "./radio-widget";
import {getUserInputFromSerializedState} from "./util";

import type {WidgetExports} from "../../types";

export default {
    name: "radio",
    displayName: "Radio / Multiple choice",
    widget: Radio,
    getStartUserInput: getRadioStartUserInput,
    isLintable: true,

    // TODO(LEMS-3185): remove serializedState
    /**
     * @deprecated - do not use in new code.
     */
    getUserInputFromSerializedState: (serializedState: unknown) => {
        return getUserInputFromSerializedState(serializedState);
    },
} satisfies WidgetExports<typeof Radio>;
