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

export function useJiptText(originalText: string): JiptText {
    const {JIPT, rendererTranslationComponents: jiptTextRegistry} =
        getDependencies();
    const isCrowdinPlaceholder =
        JIPT.useJIPT && originalText.includes(CROWDIN_PLACEHOLDER_MARKER);
    const [translatedText, setTranslatedText] = useState<string | null>(null);
    const [jiptRegistryIndex, setJiptRegistryIndex] = useState<number | null>(
        null,
    );

    // A layout effect runs before jipt.js sees the placeholder, so the
    // registry index is already on the element when it does.
    useLayoutEffect(() => {
        if (!isCrowdinPlaceholder) {
            return;
        }
        const registryIndex = jiptTextRegistry.addComponent({
            replaceJiptContent: (translation) => setTranslatedText(translation),
        });
        setJiptRegistryIndex(registryIndex);
        return () => jiptTextRegistry.removeComponentAtIndex(registryIndex);
    }, [isCrowdinPlaceholder, jiptTextRegistry]);

    if (translatedText != null) {
        return {
            displayText: translatedText,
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
