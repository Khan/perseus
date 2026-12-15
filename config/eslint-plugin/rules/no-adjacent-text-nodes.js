// @ts-check
/**
 * Disallow JSX children that render as DOM text nodes React can lose track
 * of when the page is translated.
 *
 * Chrome's translate feature doesn't edit text in place. For each text node
 * it inserts a `<font>` element holding the translation and then removes the
 * original node. React still holds a reference to that detached node, so the
 * next time it removes or inserts next to it, `removeChild` throws "Failed to
 * execute 'removeChild' on 'Node': The node to be removed is not a child of
 * this node." React only ever removes elements, which the translator leaves
 * in place, so text wrapped in its own element is safe.
 *
 * What makes a text child safe is `shouldSetTextContent` in react-dom:
 *
 *     typeof props.children === 'string' || typeof props.children === 'number'
 *
 * `children` has to be a string or number *itself*. A lone text child meets
 * that and is written with `textContent`, which doesn't depend on the
 * identity of any text node. As soon as there is a sibling of any kind,
 * `children` is an array, the check fails, and React builds a real text node
 * it will later remove. So the hazard is text with *any* sibling, not only
 * text beside text.
 *
 * Why only dynamic text:
 *
 * Applying the sibling rule literally would flag `<p>Hello <b>world</b></p>`,
 * which is a large share of all JSX. Static text is exposed in principle, but
 * the crash needs React to reach the delete path for that node, and text
 * written literally in the JSX only does so when the subtree around it is
 * removed or reordered. Dynamic text is where re-renders concentrate, so the
 * element-sibling case is limited to text that comes from an expression.
 *
 * That makes this rule a risk-prioritized subset, not a soundness guarantee.
 * Two known gaps: static text beside an element is left alone, and wrapping
 * doesn't save ternaries whose branches render different numbers of text
 * nodes. `translate="no"` on a subtree is the only complete mitigation.
 *
 * Text beside text is reported whether or not it is dynamic, since combining
 * two literals is cheap and that case was the rule's original scope.
 *
 * See: https://github.com/facebook/react/issues/11538
 * See: https://martijnhols.nl/blog/everything-about-google-translate-crashing-react
 */
const ts = require("typescript");

/**
 * @typedef {import("eslint").Rule.RuleModule} RuleModule
 * @typedef {import("eslint").Rule.RuleContext} RuleContext
 * @typedef {import("eslint").Rule.Node} Node
 */

// Types that React renders as nothing. They never create a text node, so a
// union of text and these types still renders text (or nothing at all).
const EMPTY_TYPE_FLAGS =
    ts.TypeFlags.Null |
    ts.TypeFlags.Undefined |
    ts.TypeFlags.Void |
    ts.TypeFlags.BooleanLike |
    ts.TypeFlags.Never;

const TEXT_TYPE_FLAGS =
    ts.TypeFlags.StringLike | ts.TypeFlags.NumberLike | ts.TypeFlags.BigIntLike;

/**
 * Returns true if `type` can render as a text node and can never render as
 * an element.
 *
 * Each member of the type must be text (string, number, bigint) or render
 * as nothing (null, undefined, boolean, `""`), and at least one member must
 * be text. For example, `string | undefined` qualifies, but `undefined`
 * alone does not.
 *
 * Unions that also contain non-text types (for example `ReactNode`, which
 * includes `ReactElement`) are not treated as text. Flagging them would
 * report nearly every `{children}` and we can't know statically which
 * branch is rendered.
 *
 * @param {ts.Type} type
 * @returns {boolean}
 */
function isTextType(type) {
    const parts = type.isUnion() ? type.types : [type];
    let hasText = false;
    for (const part of parts) {
        if (part.flags & TEXT_TYPE_FLAGS) {
            // React renders `""` as nothing.
            if (part.isStringLiteral() && part.value === "") {
                continue;
            }
            hasText = true;
        } else if (!(part.flags & EMPTY_TYPE_FLAGS)) {
            return false;
        }
    }
    return hasText;
}

/**
 * Returns true if `expression` can render as a text node.
 *
 * Conditional and logical expressions are inspected branch by branch so that
 * `{isOpen ? "Close" : <Icon />}` counts as text: whenever the string branch
 * is rendered, it is a text node next to its siblings.
 *
 * @param {any} expression an ESTree expression from a JSXExpressionContainer
 * @param {RuleContext} context
 * @returns {boolean}
 */
function canRenderText(expression, context) {
    switch (expression.type) {
        case "Literal":
            return (
                (typeof expression.value === "string" &&
                    expression.value !== "") ||
                typeof expression.value === "number" ||
                typeof expression.value === "bigint"
            );
        case "TemplateLiteral":
            return true;
        case "JSXElement":
        case "JSXFragment":
            return false;
        case "ConditionalExpression":
            return (
                canRenderText(expression.consequent, context) ||
                canRenderText(expression.alternate, context)
            );
        case "LogicalExpression":
            // For `a && b`, `a` only renders when it is falsy. Falsy text
            // (`0`, `""`) is rare enough that we only check the right side.
            if (expression.operator === "&&") {
                return canRenderText(expression.right, context);
            }
            return (
                canRenderText(expression.left, context) ||
                canRenderText(expression.right, context)
            );
        default:
            return hasTextType(expression, context);
    }
}

/**
 * Uses the TypeScript checker to decide whether `expression` is text. When
 * type information isn't available (for example in a .js file outside of the
 * TypeScript project), we can't tell, so we assume it isn't.
 *
 * @param {any} expression
 * @param {RuleContext} context
 * @returns {boolean}
 */
function hasTextType(expression, context) {
    const services = context.sourceCode.parserServices;
    if (!services?.program || !services.esTreeNodeToTSNodeMap) {
        return false;
    }
    const checker = services.program.getTypeChecker();
    const tsNode = services.esTreeNodeToTSNodeMap.get(expression);
    return isTextType(checker.getTypeAtLocation(tsNode));
}

/**
 * Classifies a JSX child as rendering text, rendering an element, or
 * rendering nothing at all (and so not separating its neighbours).
 *
 * "element" covers anything that isn't text and isn't nothing. Those children
 * render as element nodes, which is what makes them relevant twice over: they
 * don't merge with neighbouring text, and their presence is enough to put a
 * sibling text node on React's unsafe path (see `checkChildren`).
 *
 * @param {any} child
 * @param {RuleContext} context
 * @returns {"text" | "element" | "nothing"}
 */
function classifyChild(child, context) {
    switch (child.type) {
        case "JSXText":
            // JSX removes whitespace-only text that contains a line break.
            // Whitespace on a single line, as in `{a} {b}`, is kept.
            if (/^\s*$/.test(child.value) && child.value.includes("\n")) {
                return "nothing";
            }
            return "text";
        case "JSXExpressionContainer":
            // `{/* comment */}`
            if (child.expression.type === "JSXEmptyExpression") {
                return "nothing";
            }
            return canRenderText(child.expression, context)
                ? "text"
                : "element";
        default:
            return "element";
    }
}

/**
 * Returns true if `child` renders text whose content comes from an
 * expression rather than being written literally in the JSX.
 *
 * Only dynamic text is reported for the element-sibling case; see the
 * "Why only dynamic text" section of the file docblock.
 *
 * @param {any} child
 * @returns {boolean}
 */
function isDynamicText(child) {
    return child.type === "JSXExpressionContainer";
}

/** @type {RuleModule} */
module.exports = {
    meta: {
        type: "problem",
        docs: {
            description:
                "Disallow JSX children that render as text nodes beside a " +
                "sibling, which crash React when Chrome's translate feature " +
                "is used",
        },
        messages: {
            adjacentTextNodes:
                "This renders a text node beside a sibling. Chrome's " +
                "translate feature replaces each text node with a <font> " +
                "element, which makes React throw 'removeChild' errors when " +
                "it updates them. Wrap this text in its own element, or " +
                "combine it with adjacent text into a single string (for " +
                "example, with a template literal).",
        },
        schema: [],
    },

    create(context) {
        /** @param {any} node */
        function checkChildren(node) {
            const rendered = node.children
                .map((child) => ({
                    child,
                    kind: classifyChild(child, context),
                }))
                .filter(({kind}) => kind !== "nothing");

            // A single text child is written with `textContent`, so it is
            // safe no matter what it contains.
            if (rendered.length < 2) {
                return;
            }

            const hasElement = rendered.some(({kind}) => kind === "element");

            let previousIsText = false;
            for (const {child, kind} of rendered) {
                if (kind === "text") {
                    // Text beside text: each piece renders as its own text
                    // node. Reported on the second piece, which is the one
                    // that needs combining or wrapping.
                    //
                    // Text beside an element: this text still renders as its
                    // own text node, so translating it displaces a node React
                    // is tracking.
                    if (
                        previousIsText ||
                        (hasElement && isDynamicText(child))
                    ) {
                        context.report({
                            node: child,
                            messageId: "adjacentTextNodes",
                        });
                    }
                }
                previousIsText = kind === "text";
            }
        }

        return {
            JSXElement: checkChildren,
            JSXFragment: checkChildren,
        };
    },
};
