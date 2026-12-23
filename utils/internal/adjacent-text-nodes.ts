/**
 * Finds JSX children that render as DOM text nodes React can lose track of
 * when the page is translated.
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
 * That makes this check a risk-prioritized subset, not a soundness guarantee.
 * Two known gaps: static text beside an element is left alone, and wrapping
 * doesn't save ternaries whose branches render different numbers of text
 * nodes. `translate="no"` on a subtree is the only complete mitigation.
 *
 * Text beside text is reported whether or not it is dynamic, since combining
 * two literals is cheap.
 *
 * See: https://github.com/facebook/react/issues/11538
 * See: https://martijnhols.nl/blog/everything-about-google-translate-crashing-react
 */
import ts from "typescript";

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
 */
function isTextType(type: ts.Type): boolean {
    const parts = type.isUnion() ? type.types : [type];
    let hasText = false;
    for (const part of parts) {
        if ((part.flags & TEXT_TYPE_FLAGS) !== 0) {
            // React renders `""` as nothing.
            if (part.isStringLiteral() && part.value === "") {
                continue;
            }
            hasText = true;
        } else if ((part.flags & EMPTY_TYPE_FLAGS) === 0) {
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
 */
function canRenderText(
    expression: ts.Expression,
    checker: ts.TypeChecker,
): boolean {
    if (ts.isParenthesizedExpression(expression)) {
        return canRenderText(expression.expression, checker);
    }
    if (ts.isConditionalExpression(expression)) {
        return (
            canRenderText(expression.whenTrue, checker) ||
            canRenderText(expression.whenFalse, checker)
        );
    }
    if (ts.isBinaryExpression(expression)) {
        switch (expression.operatorToken.kind) {
            case ts.SyntaxKind.AmpersandAmpersandToken:
                // For `a && b`, `a` only renders when it is falsy. Falsy text
                // (`0`, `""`) is rare enough that we only check the right
                // side.
                return canRenderText(expression.right, checker);
            case ts.SyntaxKind.BarBarToken:
            case ts.SyntaxKind.QuestionQuestionToken:
                return (
                    canRenderText(expression.left, checker) ||
                    canRenderText(expression.right, checker)
                );
        }
    }
    return isTextType(checker.getTypeAtLocation(expression));
}

/**
 * Classifies a JSX child as rendering text, rendering an element, or
 * rendering nothing at all (and so not separating its neighbours).
 *
 * "element" covers anything that isn't text and isn't nothing. Those children
 * render as element nodes, which is what makes them relevant twice over: they
 * don't merge with neighbouring text, and their presence is enough to put a
 * sibling text node on React's unsafe path (see `findInChildren`).
 */
function classifyChild(
    child: ts.JsxChild,
    checker: ts.TypeChecker,
): "text" | "element" | "nothing" {
    if (ts.isJsxText(child)) {
        // JSX removes whitespace-only text that contains a line break.
        // Whitespace on a single line, as in `{a} {b}`, is kept.
        return child.containsOnlyTriviaWhiteSpaces ? "nothing" : "text";
    }
    if (ts.isJsxExpression(child)) {
        // `{/* comment */}`
        if (!child.expression) {
            return "nothing";
        }
        return canRenderText(child.expression, checker) ? "text" : "element";
    }
    return "element";
}

function findInChildren(
    children: ReadonlyArray<ts.JsxChild>,
    checker: ts.TypeChecker,
): ts.JsxChild[] {
    const rendered = children
        .map((child) => ({child, kind: classifyChild(child, checker)}))
        .filter(({kind}) => kind !== "nothing");

    // A single text child is written with `textContent`, so it is safe no
    // matter what it contains.
    if (rendered.length < 2) {
        return [];
    }

    const hasElement = rendered.some(({kind}) => kind === "element");

    return rendered
        .filter(({child, kind}, i) => {
            if (kind !== "text") {
                return false;
            }
            // Text beside text: each piece renders as its own text node.
            // Reported on the second piece, which is the one that needs
            // combining or wrapping.
            const followsText = i > 0 && rendered[i - 1].kind === "text";
            // Text beside an element: this text still renders as its own text
            // node, so translating it displaces a node React is tracking.
            const isDynamic = ts.isJsxExpression(child);
            return followsText || (hasElement && isDynamic);
        })
        .map(({child}) => child);
}

/**
 * Returns the JSX children in `sourceFile` that render a text node beside a
 * sibling, in source order.
 */
export function findAdjacentTextNodes(
    sourceFile: ts.SourceFile,
    checker: ts.TypeChecker,
): ts.JsxChild[] {
    const found: ts.JsxChild[] = [];
    function visit(node: ts.Node) {
        if (ts.isJsxElement(node) || ts.isJsxFragment(node)) {
            found.push(...findInChildren(node.children, checker));
        }
        ts.forEachChild(node, visit);
    }
    visit(sourceFile);
    return found.sort((a, b) => a.pos - b.pos);
}
