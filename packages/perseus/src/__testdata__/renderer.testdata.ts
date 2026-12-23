import {
    generateDefinitionOptions,
    generateDefinitionWidget,
    generateDropdownOptions,
    generateDropdownWidget,
    generateImageOptions,
    generateTestPerseusRenderer,
} from "@khanacademy/perseus-core";

import type {MockWidget} from "../widgets/mock-widgets/mock-widget-types";
import type {
    DropdownWidget,
    ImageWidget,
    PerseusRenderer,
} from "@khanacademy/perseus-core";

export const dropdownWidget: DropdownWidget = generateDropdownWidget({
    options: generateDropdownOptions({
        ariaLabel: "Test ARIA label",
        visibleLabel: "Test visible label",
        placeholder: "greater/less than or equal to",
        choices: [
            {
                content: "greater than or equal to",
                correct: false,
            },
            {
                content: "less than or equal to",
                correct: true,
            },
        ],
    }),
});

export const imageWidget: ImageWidget = {
    alignment: "block",
    graded: true,
    options: generateImageOptions({
        alt: "A number line labeled 200 to 300 with tick marks at every 5 units. The tick marks at 200, 210, 220, 230, 240, 250, 260, 270, 280, 290, and 300 are labeled. A red circle labeled A is between 220 tick mark and 230 tick mark.",
        backgroundImage: {
            height: 80,
            url: "web+graphie://ka-perseus-graphie.s3.amazonaws.com/3351ccf19e60c28a1d08664f5c16defa76ed0348",
            width: 380,
        },
    }),
    static: false,
    type: "image",
    version: {major: 0, minor: 0},
};

export const mockWidget: MockWidget = {
    type: "mock-widget",
    graded: true,
    alignment: "block",
    options: {
        value: "0.3333333333333333",
    },
    version: {
        major: 0,
        minor: 0,
    },
};

export const question1: PerseusRenderer = {
    content:
        "The total number of boxes the forklift can carry is [[☃ dropdown 1]] $60$.",
    images: {},
    widgets: {"dropdown 1": dropdownWidget},
};

export const question2: PerseusRenderer = {
    content:
        "Denis baked a peach pie and cut it into $3$ equal-sized pieces.  Denis's dad eats $1$ section of the pie.  \n\n**What fraction of the pie did Denis's dad eat?**  \n![](https://ka-perseus-graphie.s3.amazonaws.com/74a2b7583a2c26ebfb3ad714e29867541253fc97.png)    \n[[\u2603 mock-widget 1]]  \n\n\n\n",
    images: {
        "https://ka-perseus-graphie.s3.amazonaws.com/74a2b7583a2c26ebfb3ad714e29867541253fc97.png":
            {
                width: 200,
                height: 200,
            },
    },
    widgets: {"mock-widget 1": mockWidget},
};

export const definitionItem: PerseusRenderer = generateTestPerseusRenderer({
    content:
        "Mock widgets ==> [[\u2603 definition 1]] [[\u2603 definition 2]] [[\u2603 definition 3]]",
    widgets: {
        "definition 1": generateDefinitionWidget({
            options: generateDefinitionOptions({
                togglePrompt: "word",
                definition: "",
            }),
        }),
        "definition 2": generateDefinitionWidget({
            options: generateDefinitionOptions({
                togglePrompt: "word",
                definition: "",
            }),
        }),
        "definition 3": generateDefinitionWidget({
            options: generateDefinitionOptions({
                togglePrompt: "word",
                definition: "",
            }),
        }),
    },
});

// eslint-disable-next-line @typescript-eslint/consistent-type-assertions
export const mockedRandomItem: PerseusRenderer = {
    content: "Mock widgets ==> [[\u2603 radio 1]] [[\u2603 radio 2]]",
    images: {},
    widgets: {
        "radio 1": {
            graded: true,
            version: {major: 0, minor: 0},
            static: false,
            numCorrect: 1,
            hasNoneOfTheAbove: false,
            multipleSelect: false,
            countChoices: false,
            deselectEnabled: false,
            type: "radio",
            options: {
                static: false,
                countChoices: false,
                deselectEnabled: false,
                hasNoneOfTheAbove: false,
                multipleSelect: false,
                randomize: true,
                numCorrect: 1,
                choices: [
                    {
                        id: "0-0-0-0-0",
                        content: "Content 1",
                        correct: true,
                    },
                    {
                        id: "1-1-1-1-1",
                        content: "Content 2",
                        correct: false,
                    },
                    {
                        id: "2-2-2-2-2",
                        content: "Content 3",
                        correct: false,
                    },
                    {
                        id: "3-3-3-3-3",
                        content: "Content 4",
                        correct: false,
                    },
                ],
            },
            alignment: "block",
        },
        "radio 2": {
            graded: true,
            version: {major: 0, minor: 0},
            static: false,
            numCorrect: 1,
            hasNoneOfTheAbove: false,
            multipleSelect: false,
            countChoices: false,
            deselectEnabled: false,
            type: "radio",
            options: {
                static: false,
                countChoices: false,
                deselectEnabled: false,
                hasNoneOfTheAbove: false,
                multipleSelect: false,
                randomize: true,
                numCorrect: 1,
                choices: [
                    {
                        id: "0-0-0-0-0",
                        content: "Content 1",
                        correct: true,
                    },
                    {
                        id: "1-1-1-1-1",
                        content: "Content 2",
                        correct: false,
                    },
                    {
                        id: "2-2-2-2-2",
                        content: "Content 3",
                        correct: false,
                    },
                    {
                        id: "3-3-3-3-3",
                        content: "Content 4",
                        correct: false,
                    },
                ],
            },
            alignment: "block",
        },
    },
} as PerseusRenderer;

export const regularTextContent = `# Sensors and Scanners

I have reset the sensors to scan for frequencies outside the usual range. By emitting harmonic vibrations to shatter the lattices. We will monitor and adjust the frequency of the resonators. He has this ability of **instantly** interpreting and extrapolating any verbal communication he hears. It may be due to the envelope over the structure, causing hydrogen-carbon helix patterns throughout. I'm comparing the molecular integrity of that bubble against our phasers.

## Warp Core Dynamics

Exceeding reaction chamber thermal limit. We have begun power-supply calibration. Force fields have been established on all turbo lifts and crawlways. Computer, run a level-two diagnostic on warp-drive systems. Antimatter containment positive. Warp drive within normal parameters. I read an ion trail characteristic of a freighter escape pod. The bomb had a molecular-decay detonator. Detecting some unusual fluctuations in subspace frequencies.

The warp core usually consists of a matter/antimatter reaction assembly utilizing deuterium and antideuterium reacting in a dilithium crystal matrix, producing a maximum output of four thousand teradynes per second. Antimatter containment is achieved through the use of magnetic fields, which guid and direct the antimatter through the antimatter integrator to injector coils, which precisely compress and stream the antimatter into the form which enters the intermix chamber.

### Alien Life Forms

Cmdr Riker's nervous system has been invaded by an *unknown microorganism*. The organisms fuse to the nerve, intertwining at the molecular level. That's why the transporter's biofilters couldn't extract it. The vertex waves show a K-complex corresponding to an REM state. The engineering section's critical. Destruction is imminent. Their robes contain ultritium, highly explosive, virtually undetectable by your transporter.

#### Heading Level 4

Some paragraph content...

##### Heading level 5

Some paragraph content...

###### Heading level 6

Some paragraph content...
`;

export const mathContent = `# Article with math

This is a paragraph that has long sentences so it wraps across multiple lines. The paragraph contains some inline math: $y=x_0^2-1$. This demonstrates how math looks when it contains superscripts and subscripts. Here is some math that's $\\text{\\red{red}}$. And here is a fraction: $\\dfrac{2}{3}$.

Here's some block-level math:

$\\begin{aligned}
2y+\\redD{7x} &= -5 \\\\
+~5y\\redD{-7x}&=12\\\\
\\hline\\\\
7y+0 &=7
\\end{aligned}$

This is a paragraph after the block math.
`;

export const tableContent = `# Article with a Markdown table

| column A | column B (right aligned) | column C (centered)    |
| -------- | -----------------------: | :--------------------: |
| turtles  | 42                       | $\\text{\\red{red}}$   |
| bats     | 96                       | $\\text{\\blue{blue}}$ |
| cabbages | 0                        | $\\dfrac{1}{2}$        |
`;

export const titledTableContent = `# Article with a Markdown table

|| Magical Creatures ||
| column A | column B | column C |
| -------- | -------- | -------- |
| turtles  | 42       | $\\text{\\red{red}}$ |
| bats     | 96       | $\\text{\\blue{blue}}$ |
| cabbages | 0        | $\\dfrac{1}{2}$ |
`;

export const rowHeaderTableContent = `# Article with Markdown tables with row headers

An empty first column header makes the first column row headers:

|          | column A | column B |
| -------- | -------- | -------- |
| turtles  | 42       | $\\text{\\red{red}}$ |
| bats     | 96       | $\\text{\\blue{blue}}$ |

A bold first column also makes the first column row headers:

| creature     | column A | column B |
| ------------ | -------- | -------- |
| **turtles**  | 42       | $\\text{\\red{red}}$ |
| **bats**     | 96       | $\\text{\\blue{blue}}$ |
`;

export const layoutTableContent = `# Article with Markdown layout tables

All empty column headers make a layout table:

|          |          |          |
| -------- | -------- | -------- |
| turtles  | 42       | $\\text{\\red{red}}$ |
| bats     | 96       | $\\text{\\blue{blue}}$ |

A layout table's title is rendered as a paragraph rather than a caption:

|| Magical Creatures ||
|          |          |          |
| -------- | -------- | -------- |
| turtles  | 42       | $\\text{\\red{red}}$ |
| bats     | 96       | $\\text{\\blue{blue}}$ |
`;

export const codeContent = `# Article with code

Here's an example of how to write a \`greet\` function in Python to implement the famous "Hello, world" program:

\`\`\`python
def greet():
    print("Hello, world!")
\`\`\`

This is a paragraph after the code block. It contains some \`inline code that wraps across multiple lines\`.
`;

export const listsContent = `## Primary Federation ships involved in the tachyon blockade during the Klingon Civil War:

1. USS Enterprise-D
1. USS Excalibur
1. USS Merrimack
1. USS Sutherland
1. USS Charleston
1. USS Hood
1. USS Tian An Men

## Other Federation ships involved in the blockade:

- USS Ahwahnee
- USS Apollo
- USS Aries
- USS Goddard
- USS Thomas Paine
- USS Trieste

## Federation ships and their executive officers:

- USS Enterprise-D

   1. Captain Jean-Luc Picard
   1. Commander William T. Riker
- USS Defiant (DS9)

   1. Captain Benjamin Sisko
   1. Major Kira Nerys
- USS Voyager

   1. Captain Kathryn Janeway
   1. Commander Chakotay`;

export const blockquoteContent = `# Article with blockquote

A paragraph preceding two blockquotes.

> The most important property of a program is whether it accomplishes the
> intentions of its user.
>
> —[C.A.R. Hoare](https://en.wikiquote.org/wiki/C._A._R._Hoare)

> There are two ways of constructing a software design: One way is to make it
> so simple that there are obviously no deficiencies and the other way is to
> make it so complicated that there are no obvious deficiencies. The first
> method is far more difficult. It demands the same skill, devotion,
> insight, and even inspiration as the discovery of the simple physical laws
> which underlie the complex phenomena of nature.

A paragraph in between blockquotes.

> I mean, if 10 years from now, when you are doing something quick and dirty,
> you suddenly visualize that I am looking over your shoulders and say to
> yourself "Dijkstra would not have liked this", well, that would be enough
> immortality for me.
>
> —[Edsger W. Dijkstra](https://en.wikiquote.org/wiki/Edsger_W._Dijkstra)

A paragraph following the blockquotes.


`;
