import {parse, traverseContent} from "@khanacademy/pure-markdown";

import {linterError} from "../lint";
import Rule from "../rule";

// There's nothing to sort with fewer than two cards.
const minCards = 2;

// A card holding an image must hold nothing else: an image next to text,
// math, or another image is not allowed.
function hasMixedContent(card: string): boolean {
    const contentNodes: any[] = [];

    traverseContent(parse(card.trim(), {}), (node: any) => {
        // Markdown always wraps a card in a paragraph, so that wrapper
        // doesn't count as content.
        if (node.type !== "paragraph") {
            contentNodes.push(node);
        }
    });

    return (
        contentNodes.length > 1 &&
        contentNodes.some((node) => node.type === "image")
    );
}

function hasDuplicateCards(correct: string[]): boolean {
    const texts = correct
        .map((card) => card.trim())
        .filter((text) => text !== "");
    return new Set(texts).size < texts.length;
}

export default Rule.makeWidgetRule({
    name: "sorter-widget-error",
    widgetType: "sorter",
    lint(widget) {
        const issues: string[] = [];
        const correct: string[] = widget.options.correct ?? [];

        if (correct.length < minCards) {
            issues.push(`Sorter requires at least ${minCards} cards.`);
        }

        if (correct.some((card) => card.trim() === "")) {
            issues.push("Sorter cards cannot be blank.");
        }

        if (correct.some(hasMixedContent)) {
            issues.push("Sorter cards cannot mix images with other content.");
        }

        if (hasDuplicateCards(correct)) {
            issues.push("Sorter cannot have duplicate cards.");
        }

        return issues.map((issue) => linterError(issue));
    },
});
