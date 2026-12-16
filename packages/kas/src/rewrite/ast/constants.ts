import {constant, int, rational} from "./nodes";

import type {ConstNode, IntNode, RationalNode} from "./nodes";

/*
 * Shared constant nodes. Sharing is safe because nodes are never mutated.
 * The three -1s differ only in their hint, which records whether the -1
 * came from a negation, a subtraction or a division.
 */

export const NumNeg: IntNode = {...int(-1), hints: {negate: true}};
export const NumSub: IntNode = {...int(-1), hints: {subtract: true}};
export const NumDiv: IntNode = {...int(-1), hints: {divide: true}};

export const NumSqrt: RationalNode = {...rational(1, 2), hints: {root: true}};

export const NumZero: IntNode = int(0);
export const NumOne: IntNode = int(1);
export const NumTen: IntNode = int(10);

export const ConstE: ConstNode = constant("e");
export const ConstPi: ConstNode = constant("pi");
