// WARNING: Do not change or delete this file! If you do, Perseus might become
// unable to parse the current data format, which will break clients.
// If you need to add more regression tests, add a new file to this directory.
export default [
    {
        content:
            "A position vs. time graph represents the position of an object as a function of time.\n\nFor example, if you read the $y$-value of the graph below at a particular time (in seconds), you will get the position of the object (in meters) at that instant.\n\n**Try sliding the dot horizontally on the graph below to see the position at different times.**\n\n[[☃ interaction 1]]\n\n**Concept check:** According to the graph above, what is the object's position at time $t=5\\text{ s}?$\n\n [[☃ explanation 1]]",
        widgets: {
            "interaction 1": {
                type: "interaction",
                static: false,
                graded: true,
                alignment: "default",
                options: {
                    graph: {
                        editableSettings: ["canvas", "graph"],
                        box: [400, 400],
                        labels: ["\\text{time (s)}", ""],
                        range: [
                            [-2, 10],
                            [-6, 6],
                        ],
                        gridStep: [1, 1],
                        markings: "graph",
                        snapStep: [1, 1],
                        valid: true,
                        backgroundImage: {
                            url: null,
                            width: 0,
                            height: 0,
                        },
                        showProtractor: false,
                        showRuler: false,
                        rulerLabel: "",
                        rulerTicks: 10,
                    },
                    elements: [
                        {
                            type: "movable-point",
                            key: "movable-point-cac97f",
                            options: {
                                startX: "0",
                                startY: "0",
                                varSubscript: 0,
                                constraint: "none",
                                snap: 0.5,
                                constraintFn: "0",
                                constraintXMin: "0",
                                constraintXMax: "10",
                                constraintYMin: "0",
                                constraintYMax: "0",
                            },
                        },
                        {
                            type: "function",
                            key: "function-d1211c",
                            options: {
                                value: "4\\sin\\left(\\frac{\\pi}{6}x\\right)",
                                funcName: "f",
                                rangeMin: "0",
                                rangeMax: "10",
                                color: "black",
                                strokeDasharray: "",
                                strokeWidth: 2,
                            },
                        },
                        {
                            type: "point",
                            key: "point-173428",
                            options: {
                                color: "gray",
                                coordX: "x_0",
                                coordY: "4\\sin\\left(\\frac{\\pi}{6}x_0\\right)",
                            },
                        },
                        {
                            type: "line",
                            key: "line-1f2e2",
                            options: {
                                color: "#DF0030",
                                startX: "0",
                                startY: "4\\sin\\left(\\frac{\\pi}{6}x_0\\right)",
                                endX: "x_0",
                                endY: "4\\sin\\left(\\frac{\\pi}{6}x_0\\right)",
                                strokeDasharray: ". ",
                                strokeWidth: 3,
                                arrows: "",
                            },
                        },
                        {
                            type: "label",
                            key: "label-ccc69d",
                            options: {
                                label: "\\text{position~(m)}",
                                color: "black",
                                coordX: "-1.9+\\frac{0.4}{1-e^{-\\left(\\frac{x_0}{2}+0.2\\right)}}",
                                coordY: "4\\sin\\left(\\frac{\\pi}{6}x_0\\right)+\\frac{1.4}{1-e^{-\\left(\\frac{x_0}{1.3}+0.2\\right)}}-1.35",
                            },
                        },
                        {
                            type: "label",
                            key: "label-20b8fd",
                            options: {
                                label: "time",
                                color: "#DF0030",
                                coordX: "-1000",
                                coordY: "-1",
                            },
                        },
                        {
                            type: "line",
                            key: "line-508032",
                            options: {
                                color: "black",
                                startX: "x_0",
                                startY: "0",
                                endX: "x_0",
                                endY: "4\\sin\\left(\\frac{\\pi}{6}x_0\\right)",
                                strokeDasharray: ". ",
                                strokeWidth: 2,
                                arrows: "",
                            },
                        },
                        {
                            type: "rectangle",
                            key: "rectangle-7d1fe0",
                            options: {
                                color: "#fff",
                                coordX: "-1000",
                                coordY: "3",
                                width: "1",
                                height: "1",
                            },
                        },
                    ],
                    static: false,
                },
                version: {
                    major: 0,
                    minor: 0,
                },
            },
            "explanation 1": {
                type: "explanation",
                static: false,
                graded: true,
                alignment: "default",
                options: {
                    showPrompt: "Show me the answer",
                    hidePrompt: "Hide answer",
                    explanation:
                        "At $t=5\\text{ s}$ the position is $\\boxed{2\\text{ m}}.$ We can verify this by sliding the dot horizontally and seeing that the value on the vertical axis at time $t=5\\text{ s}$ is $2\\text{ m}.$",
                    widgets: {},
                    static: false,
                },
                version: {
                    major: 0,
                    minor: 0,
                },
            },
        },
        images: {},
    },
];
