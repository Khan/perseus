// English text for the graph's screen reader strings, as Perseus's
// `mockStrings` has them. Perseus Native uses these until it has
// translations; web Perseus passes its own strings.
//
// Generated from packages/perseus/src/strings.ts; keep the two in step.

import type {GraphStrings} from "./i18n";

export const englishGraphStrings: GraphStrings = {
    srAbsoluteValueArmPoint: ({x, y}) => `Point on arm at ${x} comma ${y}.`,
    srAbsoluteValueArmPointWithLabel: ({pointLabel, x, y}) =>
        `Point ${pointLabel} on arm at ${x} comma ${y}.`,
    srAbsoluteValueGraph: "An absolute value on a coordinate plane.",
    srAbsoluteValueOneXIntercept: ({intercept}) =>
        `The X-intercept is at ${intercept} comma 0.`,
    srAbsoluteValueOpensDown: "The graph opens downward.",
    srAbsoluteValueOpensUp: "The graph opens upward.",
    srAbsoluteValueSlope: ({slope}) => `The slope is ${slope}.`,
    srAbsoluteValueTwoXIntercepts: ({intercept1, intercept2}) =>
        `The X-intercepts are at ${intercept1} comma 0 and ${intercept2} comma 0.`,
    srAbsoluteValueVertex: ({x, y}) => `Vertex is at ${x} comma ${y}.`,
    srAbsoluteValueVertexOrigin: "Vertex is at the origin.",
    srAbsoluteValueVertexPoint: ({x, y}) => `Vertex point at ${x} comma ${y}.`,
    srAbsoluteValueVertexPointWithLabel: ({pointLabel, x, y}) =>
        `Vertex point ${pointLabel} at ${x} comma ${y}.`,
    srAbsoluteValueYIntercept: ({intercept}) =>
        `The Y-intercept is at 0 comma ${intercept}.`,
    srAngleEndingSide: ({pointLabel, x, y}) =>
        `Point ${pointLabel}, ending side at ${x} comma ${y}.`,
    srAngleGraphAriaDescription: ({
        angleMeasure,
        vertexX,
        vertexY,
        startingSideX,
        startingSideY,
        endingSideX,
        endingSideY,
    }) =>
        `The angle measure is ${angleMeasure} degrees with a vertex at ${vertexX} comma ${vertexY}, a point on the starting side at ${startingSideX} comma ${startingSideY} and a point on the ending side at ${endingSideX} comma ${endingSideY}.`,
    srAngleGraphAriaLabel: "An angle on a coordinate plane.",
    srAngleStartingSide: ({pointLabel, x, y}) =>
        `Point ${pointLabel}, starting side at ${x} comma ${y}.`,
    srAngleVertexWithAngleMeasure: ({pointLabel, x, y, angleMeasure}) =>
        `Point ${pointLabel}, vertex at ${x} comma ${y}. Angle ${angleMeasure} degrees.`,
    srCircleGraph: "A circle on a coordinate plane.",
    srCircleOuterPoints: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        point3X,
        point3Y,
        point4X,
        point4Y,
    }) =>
        `Points on the circle at ${point1X} comma ${point1Y}, ${point2X} comma ${point2Y}, ${point3X} comma ${point3Y}, ${point4X} comma ${point4Y}.`,
    srCircleRadius: ({radius}) => `Circle radius is ${radius}.`,
    srCircleRadiusPointLeft: ({radiusPointX, radiusPointY}) =>
        `Left radius endpoint at ${radiusPointX} comma ${radiusPointY}.`,
    srCircleRadiusPointLeftWithLabel: ({
        pointLabel,
        radiusPointX,
        radiusPointY,
    }) =>
        `Left radius endpoint ${pointLabel} at ${radiusPointX} comma ${radiusPointY}.`,
    srCircleRadiusPointRight: ({radiusPointX, radiusPointY}) =>
        `Right radius endpoint at ${radiusPointX} comma ${radiusPointY}.`,
    srCircleRadiusPointRightWithLabel: ({
        pointLabel,
        radiusPointX,
        radiusPointY,
    }) =>
        `Right radius endpoint ${pointLabel} at ${radiusPointX} comma ${radiusPointY}.`,
    srCircleShape: ({centerX, centerY}) =>
        `Circle. The center point is at ${centerX} comma ${centerY}.`,
    srExponentialAboveAsymptote: "The curve lies above the asymptote.",
    srExponentialAsymptote: ({asymptoteY}) =>
        `Horizontal asymptote at y equals ${asymptoteY}`,
    srExponentialBelowAsymptote: "The curve lies below the asymptote.",
    srExponentialDescriptionLeftPos: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteY,
    }) =>
        `The curve passes through ${point1X} comma ${point1Y} and ${point2X} comma ${point2Y} as the curve approaches y equals ${asymptoteY} from the left and extends to positive infinity.`,
    srExponentialDescriptionRightNeg: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteY,
    }) =>
        `The curve passes through ${point1X} comma ${point1Y} and ${point2X} comma ${point2Y} as the curve approaches y equals ${asymptoteY} from the right and extends to negative infinity.`,
    srExponentialGraph: "An exponential curve on a coordinate plane.",
    srExponentialInteractiveElements: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteY,
    }) =>
        `Exponential graph with points at ${point1X} comma ${point1Y}, ${point2X} comma ${point2Y}, and a horizontal asymptote at y equals ${asymptoteY}.`,
    srExponentialIntercepts: ({xIntercept, yIntercept}) =>
        `The x-intercept is at ${xIntercept} comma 0. The y-intercept is at 0 comma ${yIntercept}.`,
    srExponentialNoCurve: ({point1X, point1Y, point2X, point2Y, asymptoteY}) =>
        `No exponential curve can be drawn through ${point1X} comma ${point1Y} and ${point2X} comma ${point2Y} with a horizontal asymptote at y equals ${asymptoteY}. Move both points to the same side of the asymptote to draw the curve.`,
    srExponentialPoint: ({pointLabel, x, y}) =>
        `Point ${pointLabel} on an exponential curve at ${x} comma ${y}.`,
    srExponentialYIntercept: ({yIntercept}) =>
        `The y-intercept is at 0 comma ${yIntercept}.`,
    srInteractiveElements: ({elements}) => `Interactive elements: ${elements}`,
    srLinearGrabHandle: ({point1X, point1Y, point2X, point2Y}) =>
        `Line going through point ${point1X} comma ${point1Y} and point ${point2X} comma ${point2Y}.`,
    srLinearGraph: "A line on a coordinate plane.",
    srLinearGraphBothIntercepts: ({xIntercept, yIntercept}) =>
        `The line crosses the X-axis at ${xIntercept} comma 0 and the Y-axis at 0 comma ${yIntercept}.`,
    srLinearGraphOriginIntercept:
        "The line crosses the X and Y axes at the graph's origin.",
    srLinearGraphPoints: ({point1X, point1Y, point2X, point2Y}) =>
        `The line has two points, point 1 at ${point1X} comma ${point1Y} and point 2 at ${point2X} comma ${point2Y}.`,
    srLinearGraphSlopeDecreasing: "Its slope decreases from left to right.",
    srLinearGraphSlopeHorizontal: "Its slope is zero.",
    srLinearGraphSlopeIncreasing: "Its slope increases from left to right.",
    srLinearGraphSlopeVertical: "Its slope is undefined.",
    srLinearGraphXOnlyIntercept: ({xIntercept}) =>
        `The line crosses the X-axis at ${xIntercept} comma 0.`,
    srLinearGraphYOnlyIntercept: ({yIntercept}) =>
        `The line crosses the Y-axis at 0 comma ${yIntercept}.`,
    srLinearSystemGrabHandle: ({
        lineNumber,
        point1X,
        point1Y,
        point2X,
        point2Y,
    }) =>
        `Line ${lineNumber} going through point ${point1X} comma ${point1Y} and point ${point2X} comma ${point2Y}.`,
    srLinearSystemGraph: "Two lines on a coordinate plane.",
    srLinearSystemIntersection: ({x, y}) =>
        `Line 1 and line 2 intersect at point ${x} comma ${y}.`,
    srLinearSystemParallel: "Line 1 and line 2 are parallel.",
    srLinearSystemPoint: ({lineNumber, pointLabel, x, y}) =>
        `Point ${pointLabel} on line ${lineNumber} at ${x} comma ${y}.`,
    srLinearSystemPoints: ({lineNumber, point1X, point1Y, point2X, point2Y}) =>
        `Line ${lineNumber} has two points, point 1 at ${point1X} comma ${point1Y} and point 2 at ${point2X} comma ${point2Y}.`,
    srLogarithmAsymptote: ({asymptoteX}) =>
        `Vertical asymptote at x equals ${asymptoteX}.`,
    srLogarithmDescriptionLeftNeg: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteX,
    }) =>
        `The curve passes through ${point1X} comma ${point1Y} and ${point2X} comma ${point2Y} as the curve approaches x equals ${asymptoteX} from the left and extends to negative infinity.`,
    srLogarithmDescriptionLeftPos: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteX,
    }) =>
        `The curve passes through ${point1X} comma ${point1Y} and ${point2X} comma ${point2Y} as the curve approaches x equals ${asymptoteX} from the left and extends to positive infinity.`,
    srLogarithmDescriptionRightNeg: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteX,
    }) =>
        `The curve passes through ${point1X} comma ${point1Y} and ${point2X} comma ${point2Y} as the curve approaches x equals ${asymptoteX} from the right and extends to negative infinity.`,
    srLogarithmDescriptionRightPos: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteX,
    }) =>
        `The curve passes through ${point1X} comma ${point1Y} and ${point2X} comma ${point2Y} as the curve approaches x equals ${asymptoteX} from the right and extends to positive infinity.`,
    srLogarithmGraph: "A logarithmic curve on a coordinate plane.",
    srLogarithmInteractiveElements: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteX,
    }) =>
        `Logarithmic graph with points at ${point1X} comma ${point1Y}, ${point2X} comma ${point2Y}, and a vertical asymptote at x equals ${asymptoteX}.`,
    srLogarithmIntercepts: ({xIntercept, yIntercept}) =>
        `The x-intercept is at ${xIntercept} comma 0. The y-intercept is at 0 comma ${yIntercept}.`,
    srLogarithmNoCurve: ({point1X, point1Y, point2X, point2Y, asymptoteX}) =>
        `No curve can be drawn through ${point1X} comma ${point1Y} and ${point2X} comma ${point2Y} with a vertical asymptote at x equals ${asymptoteX}. Move both points to the same side of the asymptote to draw the curve.`,
    srLogarithmPoint: ({pointLabel, x, y}) =>
        `Point ${pointLabel} on a logarithmic curve at ${x} comma ${y}.`,
    srLogarithmToLeftOfAsymptote: "The curve is to the left of the asymptote.",
    srLogarithmToRightOfAsymptote:
        "The curve is to the right of the asymptote.",
    srLogarithmXIntercept: ({xIntercept}) =>
        `The x-intercept is at ${xIntercept} comma 0.`,
    srMultipleSegmentGraphAriaLabel: ({countOfSegments}) =>
        `${countOfSegments} segments on a coordinate plane.`,
    srMultipleSegmentGraphEndpointAriaLabel: ({
        pointLabel,
        x,
        y,
        indexOfSegment,
    }) =>
        `Endpoint ${pointLabel} on segment ${indexOfSegment} at ${x} comma ${y}.`,
    srMultipleSegmentIndividualLabel: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        indexOfSegment,
    }) =>
        `Segment ${indexOfSegment}: Endpoint 1 at ${point1X} comma ${point1Y}. Endpoint 2 at ${point2X} comma ${point2Y}.`,
    srNoInteractiveElements: "No interactive elements",
    srPointAtCoordinates: ({pointLabel, x, y}) =>
        `Point ${pointLabel} at ${x} comma ${y}.`,
    srPolygonElementsNum: ({num}) => `A polygon with ${num} points.`,
    srPolygonElementsOne: "A polygon with 1 point.",
    srPolygonGraph: "A polygon.",
    srPolygonGraphCoordinatePlane: "A polygon on a coordinate plane.",
    srPolygonGraphPointsNum: ({num}) => `The polygon has ${num} points.`,
    srPolygonGraphPointsOne: "The polygon has 1 point.",
    srPolygonSideLength: ({pointNum, length}) =>
        `A line segment, length equal to ${length} units, connects to point ${pointNum}.`,
    srPolygonSideLengthApprox: ({pointNum, length}) =>
        `A line segment, length approximately equal to ${length} units, connects to point ${pointNum}.`,
    srQuadraticFaceDown: "The parabola opens downward.",
    srQuadraticFaceUp: "The parabola opens upward.",
    srQuadraticGraph: "A parabola on a 4-quadrant coordinate plane.",
    srQuadraticGraphVertexOrigin: "Vertex is at the origin.",
    srQuadraticGraphVertexQuadrant: ({quadrant}) =>
        `Vertex is in quadrant ${quadrant}.`,
    srQuadraticGraphVertexXAxis: "Vertex is on the X-axis.",
    srQuadraticGraphVertexYAxis: "Vertex is on the Y-axis.",
    srQuadraticInteractiveElements: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        point3X,
        point3Y,
    }) =>
        `Parabola with points at ${point1X} comma ${point1Y}, ${point2X} comma ${point2Y}, and ${point3X} comma ${point3Y}.`,
    srQuadraticOneXIntercept: ({intercept}) =>
        `The X-intercept is at ${intercept} comma 0.`,
    srQuadraticPointAxis: ({pointLabel, x, y}) =>
        `Point ${pointLabel} on parabola at ${x} comma ${y}.`,
    srQuadraticPointOrigin: ({pointLabel}) =>
        `Point ${pointLabel} on parabola at the origin.`,
    srQuadraticPointQuadrant: ({pointLabel, x, y, quadrant}) =>
        `Point ${pointLabel} on parabola in quadrant ${quadrant} at ${x} comma ${y}.`,
    srQuadraticTwoXIntercepts: ({intercept1, intercept2}) =>
        `The X-intercepts are at ${intercept1} comma 0 and ${intercept2} comma 0.`,
    srQuadraticYIntercept: ({intercept}) =>
        `The Y-intercept is at 0 comma ${intercept}.`,
    srRayEndpoint: ({x, y}) => `Endpoint at ${x} comma ${y}.`,
    srRayEndpointWithLabel: ({pointLabel, x, y}) =>
        `Endpoint ${pointLabel} at ${x} comma ${y}.`,
    srRayGrabHandle: ({point1X, point1Y, point2X, point2Y}) =>
        `Ray with endpoint ${point1X} comma ${point1Y} going through point ${point2X} comma ${point2Y}.`,
    srRayGraph: "A ray on a coordinate plane.",
    srRayPoints: ({point1X, point1Y, point2X, point2Y}) =>
        `The endpoint is at ${point1X} comma ${point1Y} and the ray goes through point ${point2X} comma ${point2Y}.`,
    srRayTerminalPoint: ({x, y}) => `Through point at ${x} comma ${y}.`,
    srRayTerminalPointWithLabel: ({pointLabel, x, y}) =>
        `Through point ${pointLabel} at ${x} comma ${y}.`,
    srSegmentGrabHandle: ({point1X, point1Y, point2X, point2Y}) =>
        `Segment from ${point1X} comma ${point1Y} to ${point2X} comma ${point2Y}.`,
    srSegmentLength: ({length}) => `Segment length ${length} units.`,
    srSingleSegmentGraphAriaLabel: "A line segment on a coordinate plane.",
    srSingleSegmentGraphEndpointAriaLabel: ({pointLabel, x, y}) =>
        `Endpoint ${pointLabel} at ${x} comma ${y}.`,
    srSingleSegmentLabel: ({point1X, point1Y, point2X, point2Y}) =>
        `Endpoint 1 at ${point1X} comma ${point1Y}. Endpoint 2 at ${point2X} comma ${point2Y}.`,
    srSinusoidDescription: ({minValue, maxValue, cycleStart, cycleEnd}) =>
        `The graph shows a wave with a minimum value of ${minValue} and a maximum value of ${maxValue}. The wave completes a full cycle from ${cycleStart} to ${cycleEnd}.`,
    srSinusoidFlatPoint: ({x, y}) => `Line through point at ${x} comma ${y}.`,
    srSinusoidFlatPointWithLabel: ({pointLabel, x, y}) =>
        `Line through point ${pointLabel} at ${x} comma ${y}.`,
    srSinusoidGraph: "A sinusoid function on a coordinate plane.",
    srSinusoidInteractiveElements: ({point1X, point1Y, point2X, point2Y}) =>
        `Sinusoid graph with midline intersection point at ${point1X} comma ${point1Y} and extremum point at ${point2X} comma ${point2Y}.`,
    srSinusoidMaxPoint: ({x, y}) => `Maximum point at ${x} comma ${y}.`,
    srSinusoidMaxPointWithLabel: ({pointLabel, x, y}) =>
        `Maximum point ${pointLabel} at ${x} comma ${y}.`,
    srSinusoidMinPoint: ({x, y}) => `Minimum point at ${x} comma ${y}.`,
    srSinusoidMinPointWithLabel: ({pointLabel, x, y}) =>
        `Minimum point ${pointLabel} at ${x} comma ${y}.`,
    srSinusoidRootPoint: ({x, y}) => `Midline intersection at ${x} comma ${y}.`,
    srSinusoidRootPointWithLabel: ({pointLabel, x, y}) =>
        `Midline intersection point ${pointLabel} at ${x} comma ${y}.`,
    srTangentAsymptotes: ({leftAsymptote, rightAsymptote}) =>
        `The nearest vertical asymptotes are at x equals ${leftAsymptote} and x equals ${rightAsymptote}.`,
    srTangentControlPoint: ({x, y}) => `Control point at ${x} comma ${y}.`,
    srTangentControlPointWithLabel: ({pointLabel, x, y}) =>
        `Control point ${pointLabel} at ${x} comma ${y}.`,
    srTangentDecreasing: ({period}) =>
        `The curve decreases through the inflection point, repeating every ${period} units.`,
    srTangentDescriptionPoints: ({
        inflectionX,
        inflectionY,
        controlX,
        controlY,
    }) =>
        `The curve passes through an inflection point at ${inflectionX} comma ${inflectionY} and a control point at ${controlX} comma ${controlY}.`,
    srTangentGraph: "A tangent curve on a coordinate plane.",
    srTangentIncreasing: ({period}) =>
        `The curve increases through the inflection point, repeating every ${period} units.`,
    srTangentInflectionPoint: ({x, y}) =>
        `Inflection point at ${x} comma ${y}.`,
    srTangentInflectionPointWithLabel: ({pointLabel, x, y}) =>
        `Inflection point ${pointLabel} at ${x} comma ${y}.`,
    srTangentInteractiveElements: ({point1X, point1Y, point2X, point2Y}) =>
        `Tangent graph with inflection point at ${point1X} comma ${point1Y} and control point at ${point2X} comma ${point2Y}.`,
    srVectorGrabHandle: ({tailX, tailY, headX, headY}) =>
        `Vector from ${tailX} comma ${tailY} to ${headX} comma ${headY}.`,
    srVectorGraph: "A vector on a coordinate plane.",
    srVectorHeadPoint: ({x, y}) => `Vector head at ${x} comma ${y}.`,
    srVectorMagnitudeDirection: ({magnitude, direction}) =>
        `The vector has a magnitude of ${magnitude} and a direction of ${direction} degrees.`,
    srVectorPoints: ({tailX, tailY, headX, headY}) =>
        `The tail is at ${tailX} comma ${tailY} and the head is at ${headX} comma ${headY}.`,
};
