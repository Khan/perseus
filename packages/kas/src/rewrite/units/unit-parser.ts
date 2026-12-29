import {createUnitLexer} from "./unit-lexer";

import type {UnitToken, UnitTokenType} from "./unit-lexer";

/*
 * Recursive-descent parser for unit-tagged values, ported from
 * unitvalue.jison:
 *
 *   unitvalue := magnitude unit EOF | unit EOF
 *   magnitude := float (POW int)?
 *   unit      := multatoms (DIV multatoms)?
 *   multatoms := expatom (MUL? expatom)*
 *   expatom   := ATOM ("^" NAT)?
 *
 * Errors repeat the Jison parser's messages, including which tokens the
 * LALR state it failed in would have accepted.
 */

export type UnitSpec = {name: string; pow: number};

export type UnitList = {num: UnitSpec[]; denom: UnitSpec[] | null};

export type UnitValue =
    | {type: "unitMagnitude"; magnitude: string; unit: UnitList}
    | {type: "unitStandalone"; unit: UnitList};

/** What the LALR states that can fail on a token would have accepted. */
const expectedAt = {
    start: ["ATOM", "FLOAT", "NAT"],
    atom: ["ATOM"],
    end: ["EOF"],
    afterFloat: ["POW", "ATOM"],
    afterNat: ["EOF", "POW", "DIV", "MUL", "ATOM"],
    afterAtom: ["EOF", "DIV", "MUL", "^", "ATOM"],
    afterExpAtom: ["EOF", "DIV", "MUL", "ATOM"],
    exponent: ["NAT", "NEG"],
    nat: ["NAT"],
} satisfies Record<string, UnitTokenType[]>;

export function parseUnitValue(input: string): UnitValue {
    const lexer = createUnitLexer(input);
    let lookahead: UnitToken | null = null;
    // Jison reports the line of the last token it shifted.
    let shiftedLine = 0;

    function peek(): UnitToken {
        if (lookahead === null) {
            lookahead = lexer.next();
        }
        return lookahead;
    }

    function shift(): UnitToken {
        const token = peek();
        lookahead = null;
        shiftedLine = lexer.line();
        return token;
    }

    function fail(expected: UnitTokenType[]): never {
        throw new Error(
            "Parse error on line " +
                (shiftedLine + 1) +
                ":\n" +
                lexer.showPosition() +
                "\nExpecting " +
                expected.map((type) => "'" + type + "'").join(", ") +
                ", got '" +
                peek().type +
                "'",
        );
    }

    function expect(expected: UnitTokenType[]): UnitToken {
        if (!expected.includes(peek().type)) {
            fail(expected);
        }
        return peek();
    }

    function parseMagnitude(): string {
        const number = shift();
        if (number.type === "NAT") {
            expect(expectedAt.afterNat);
        }
        if (expect(expectedAt.afterFloat).type === "ATOM") {
            return number.text;
        }
        shift();
        if (peek().type === "NEG") {
            shift();
            expect(expectedAt.nat);
            return number.text + "e-" + shift().text;
        }
        expect(expectedAt.exponent);
        return number.text + "e" + shift().text;
    }

    function parseExpAtom(): UnitSpec {
        const name = shift().text;
        if (expect(expectedAt.afterAtom).type !== "^") {
            return {name, pow: 1};
        }
        shift();
        expect(expectedAt.nat);
        const pow = Number(shift().text);
        if (expect(expectedAt.afterNat).type === "POW") {
            fail(expectedAt.afterExpAtom);
        }
        return {name, pow};
    }

    // Starts on an ATOM and stops before EOF or DIV.
    function parseMultAtoms(): UnitSpec[] {
        const atoms = [parseExpAtom()];
        for (;;) {
            const next = peek().type;
            if (next === "MUL") {
                shift();
                expect(expectedAt.atom);
            } else if (next !== "ATOM") {
                return atoms;
            }
            atoms.push(parseExpAtom());
        }
    }

    function parseUnit(): UnitList {
        const num = parseMultAtoms();
        if (peek().type !== "DIV") {
            return {num, denom: null};
        }
        shift();
        expect(expectedAt.atom);
        return {num, denom: parseMultAtoms()};
    }

    if (expect(expectedAt.start).type === "ATOM") {
        const unit = parseUnit();
        expect(expectedAt.end);
        return {type: "unitStandalone", unit};
    }
    const magnitude = parseMagnitude();
    expect(expectedAt.atom);
    const unit = parseUnit();
    expect(expectedAt.end);
    return {type: "unitMagnitude", magnitude, unit};
}
