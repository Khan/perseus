import {useLayoutEffect, useState} from "react";

import {getDependencies} from "../dependencies";

// Crowdin's in-context translation (JIPT) swaps each string for a placeholder
// like `crwdns2657085:0crwdne2657085:0`.
const CROWDIN_PLACEHOLDER_MARKER = "crwdns";

type JiptText = {
    displayText: string;
    isAwaitingTranslation: boolean;
    jiptRegistryIndex: number | null;
};

type JiptTranslation = {
    sourceText: string;
    translatedText: string;
};

export function useJiptText(originalText: string): JiptText {
    const {JIPT, rendererTranslationComponents: jiptTextRegistry} =
        getDependencies();
    const isCrowdinPlaceholder =
        JIPT.useJIPT && originalText.includes(CROWDIN_PLACEHOLDER_MARKER);
    const [jiptTranslation, setJiptTranslation] =
        useState<JiptTranslation | null>(null);
    const [jiptRegistryIndex, setJiptRegistryIndex] = useState<number | null>(
        null,
    );

    // A layout effect adds the registry index to the element before
    // jipt.js processes the placeholder.
    useLayoutEffect(() => {
        if (!isCrowdinPlaceholder) {
            return;
        }
        const registryIndex = jiptTextRegistry.addComponent({
            replaceJiptContent: (translatedText) =>
                setJiptTranslation({sourceText: originalText, translatedText}),
        });
        setJiptRegistryIndex(registryIndex);
        return () => jiptTextRegistry.removeComponentAtIndex(registryIndex);
    }, [originalText, isCrowdinPlaceholder, jiptTextRegistry]);

    if (jiptTranslation?.sourceText === originalText) {
        return {
            displayText: jiptTranslation.translatedText,
            isAwaitingTranslation: false,
            jiptRegistryIndex: null,
        };
    }
    return {
        displayText: originalText,
        isAwaitingTranslation: isCrowdinPlaceholder,
        jiptRegistryIndex,
    };
}
