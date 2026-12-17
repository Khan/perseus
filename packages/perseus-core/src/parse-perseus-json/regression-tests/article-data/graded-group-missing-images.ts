// WARNING: Do not change or delete this file! If you do, Perseus might become
// unable to parse the current data format, which will break clients.
// If you need to add more regression tests, add a new file to this directory.
export default [
    {
        content:
            "## Understanding length\n\nLength describes how long something is from one end to the other. We use length to describe height, width, distance, and the size of everyday objects. Different measurement systems use different units, even though the idea of length remains simple.\n\nThe metric system measures length in millimeters, centimeters, meters, and kilometers. These units scale by factors of $10$, so you can convert them easily. For example, a door that measures about $2\\text{ m}$ tall, which equals $200\\text{ cm}$ or $0.002\\text{ km}$.\n\nThe customary system measures length in inches, feet, yards, and miles. Because these units don’t scale by tens, you convert them by multiplying or dividing by numbers like $12$ or $3$. For example, a door that measures about $7\\text{ ft}$ tall, which equals $84\\text{ in}$ or a little more than $2\\text{ yd}$.",
        images: {},
        widgets: {},
    },
    {
        content:
            "### Comparing the units\n\nThese examples show what different length units look like in real life.\n\n| Unit | Example |\n|:-|:-|\n| $1$ millimeter ($\\text{mm}$) | thickness of a credit card, thickness of a grain of rice |\n| $1$ centimeter ($\\text{cm}$) | width of a thumb, length of a staple |\n| $1$ meter ($\\text{m}$) | guitar, baseball bat |\n| $1$ kilometer ($\\text{km}$) | distance of a long walk or run |\n| $1$ inch ($\\text{in}$) | paperclip, bottle cap diameter |\n| $1$ foot ($\\text{ft}$) | ruler, height of a small toddler’s step |\n| $1$ yard ($\\text{yd}$) | baseball bat, length of a large stride |\n| $1$ mile ($\\text{mi}$) | neighborhood distance, car travel distance |",
        images: {},
        widgets: {},
    },
    {
        content: "### Let's Practice!\n\n[[☃ graded-group-set 1]]",
        images: {},
        widgets: {
            "graded-group-set 1": {
                alignment: "default",
                graded: true,
                options: {
                    gradedGroups: [
                        {
                            content:
                                "**About how long is a pencil?**\n\n[[☃ radio 1]]",
                            title: "Measuring length",
                            widgets: {
                                "radio 1": {
                                    alignment: "default",
                                    graded: true,
                                    options: {
                                        choices: [
                                            {
                                                content: "$8\\text{ mm}$",
                                                correct: false,
                                                id: "choice-0",
                                            },
                                            {
                                                content: "$8\\text{ in}$",
                                                correct: true,
                                                id: "choice-1",
                                            },
                                            {
                                                content: "$80\\text{ m}$",
                                                correct: false,
                                                id: "choice-2",
                                            },
                                            {
                                                content: "$8\\text{ km}$",
                                                correct: false,
                                                id: "choice-3",
                                            },
                                        ],
                                        countChoices: false,
                                        deselectEnabled: false,
                                        hasNoneOfTheAbove: false,
                                        multipleSelect: false,
                                        numCorrect: 1,
                                        randomize: false,
                                    },
                                    static: false,
                                    type: "radio",
                                    version: {major: 3, minor: 0},
                                },
                            },
                        },
                        {
                            content:
                                "**About how tall is a classroom door?**\n\n[[☃ radio 1]]",
                            title: "Measuring length",
                            widgets: {
                                "radio 1": {
                                    alignment: "default",
                                    graded: true,
                                    options: {
                                        choices: [
                                            {
                                                content: "$2\\text{ m}$",
                                                correct: true,
                                                id: "choice-1",
                                            },
                                            {
                                                content: "$2\\text{ cm}$",
                                                correct: false,
                                                id: "choice-0",
                                            },
                                            {
                                                content: "$20\\text{ m}$",
                                                correct: false,
                                                id: "choice-2",
                                            },
                                            {
                                                content: "$2\\text{ km}$",
                                                correct: false,
                                                id: "choice-3",
                                            },
                                        ],
                                        countChoices: false,
                                        deselectEnabled: false,
                                        hasNoneOfTheAbove: false,
                                        multipleSelect: false,
                                        numCorrect: 1,
                                        randomize: false,
                                    },
                                    static: false,
                                    type: "radio",
                                    version: {major: 3, minor: 0},
                                },
                            },
                        },
                        {
                            content:
                                "**About how tall is a water bottle?**\n\n[[☃ radio 1]]",
                            title: "Measuring length",
                            widgets: {
                                "radio 1": {
                                    alignment: "default",
                                    graded: true,
                                    options: {
                                        choices: [
                                            {
                                                content: "$1\\text{ mm}$",
                                                correct: false,
                                                id: "choice-1",
                                            },
                                            {
                                                content: "$3\\text{ m}$",
                                                correct: false,
                                                id: "choice-2",
                                            },
                                            {
                                                content: "$25\\text{ cm}$",
                                                correct: true,
                                                id: "choice-0",
                                            },
                                            {
                                                content: "$3\\text{ km}$",
                                                correct: false,
                                                id: "choice-3",
                                            },
                                        ],
                                        countChoices: false,
                                        deselectEnabled: false,
                                        hasNoneOfTheAbove: false,
                                        multipleSelect: false,
                                        numCorrect: 1,
                                        randomize: false,
                                    },
                                    static: false,
                                    type: "radio",
                                    version: {major: 3, minor: 0},
                                },
                            },
                        },
                        {
                            content:
                                "**About how long is a football field?**\n\n[[☃ radio 1]]",
                            title: "Measuring length",
                            widgets: {
                                "radio 1": {
                                    alignment: "default",
                                    graded: true,
                                    options: {
                                        choices: [
                                            {
                                                content: "$100\\text{ in}$",
                                                correct: false,
                                                id: "choice-1",
                                            },
                                            {
                                                content: "$1\\text{ m}$",
                                                correct: false,
                                                id: "choice-2",
                                            },
                                            {
                                                content: "$100\\text{ yd}$",
                                                correct: true,
                                                id: "choice-0",
                                            },
                                            {
                                                content: "$10\\text{ km}$",
                                                correct: false,
                                                id: "choice-3",
                                            },
                                        ],
                                        countChoices: false,
                                        deselectEnabled: false,
                                        hasNoneOfTheAbove: false,
                                        multipleSelect: false,
                                        numCorrect: 1,
                                        randomize: false,
                                    },
                                    static: false,
                                    type: "radio",
                                    version: {major: 3, minor: 0},
                                },
                            },
                        },
                    ],
                },
                static: false,
                type: "graded-group-set",
                version: {major: 0, minor: 0},
            },
        },
    },
    {
        content:
            "### Summing it up\n\n- Length measures how long something is from end to end.\n- Millimeters, centimeters, inches, and feet are useful for very small lengths.\n- Meters, yards, kilometers, and miles are useful for larger distances.",
        images: {},
        widgets: {},
    },
];
