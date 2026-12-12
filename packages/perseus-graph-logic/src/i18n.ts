/**
 * The translated strings the graph's screen reader text uses, as declared
 * in Perseus's `PerseusStrings`. Perseus passes its own strings, which
 * have these and more.
 */
export type GraphStrings = {
    srAbsoluteValueArmPoint: ({x, y}: {x: string; y: string}) => string;
    srAbsoluteValueArmPointWithLabel: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srAbsoluteValueGraph: string;
    srAbsoluteValueOneXIntercept: ({intercept}: {intercept: string}) => string;
    srAbsoluteValueOpensDown: string;
    srAbsoluteValueOpensUp: string;
    srAbsoluteValueSlope: ({slope}: {slope: string}) => string;
    srAbsoluteValueTwoXIntercepts: ({
        intercept1,
        intercept2,
    }: {
        intercept1: string;
        intercept2: string;
    }) => string;
    srAbsoluteValueVertex: ({x, y}: {x: string; y: string}) => string;
    srAbsoluteValueVertexOrigin: string;
    srAbsoluteValueVertexPoint: ({x, y}: {x: string; y: string}) => string;
    srAbsoluteValueVertexPointWithLabel: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srAbsoluteValueYIntercept: ({intercept}: {intercept: string}) => string;
    srAngleEndingSide: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srAngleGraphAriaDescription: ({
        angleMeasure,
        vertexX,
        vertexY,
        startingSideX,
        startingSideY,
        endingSideX,
        endingSideY,
    }: {
        angleMeasure: string;
        vertexX: string;
        vertexY: string;
        startingSideX: string;
        startingSideY: string;
        endingSideX: string;
        endingSideY: string;
    }) => string;
    srAngleGraphAriaLabel: string;
    srAngleStartingSide: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srAngleVertexWithAngleMeasure: ({
        pointLabel,
        x,
        y,
        angleMeasure,
    }: {
        pointLabel: string;
        x: string;
        y: string;
        angleMeasure: string;
    }) => string;
    srCircleGraph: string;
    srCircleOuterPoints: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        point3X,
        point3Y,
        point4X,
        point4Y,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        point3X: string;
        point3Y: string;
        point4X: string;
        point4Y: string;
    }) => string;
    srCircleRadius: ({radius}: {radius: number}) => string;
    srCircleRadiusPointLeft: ({
        radiusPointX,
        radiusPointY,
    }: {
        radiusPointX: string;
        radiusPointY: string;
    }) => string;
    srCircleRadiusPointLeftWithLabel: ({
        pointLabel,
        radiusPointX,
        radiusPointY,
    }: {
        pointLabel: string;
        radiusPointX: string;
        radiusPointY: string;
    }) => string;
    srCircleRadiusPointRight: ({
        radiusPointX,
        radiusPointY,
    }: {
        radiusPointX: string;
        radiusPointY: string;
    }) => string;
    srCircleRadiusPointRightWithLabel: ({
        pointLabel,
        radiusPointX,
        radiusPointY,
    }: {
        pointLabel: string;
        radiusPointX: string;
        radiusPointY: string;
    }) => string;
    srCircleShape: ({
        centerX,
        centerY,
    }: {
        centerX: string;
        centerY: string;
    }) => string;
    // Whether the curve sits entirely above or below the asymptote (sign of a).
    srExponentialAboveAsymptote: string;
    srExponentialAsymptote: ({asymptoteY}: {asymptoteY: string}) => string;
    srExponentialBelowAsymptote: string;
    srExponentialDescriptionLeftPos: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteY,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        asymptoteY: string;
    }) => string;
    // The flat tail's behavior. Both axes track sign(b), so only two
    // combinations occur: hugs the asymptote on the right while trailing to
    // negative infinity, or hugs it on the left while trailing to positive
    // infinity.
    srExponentialDescriptionRightNeg: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteY,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        asymptoteY: string;
    }) => string;
    srExponentialGraph: string;
    srExponentialInteractiveElements: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteY,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        asymptoteY: string;
    }) => string;
    srExponentialIntercepts: ({
        xIntercept,
        yIntercept,
    }: {
        xIntercept: string;
        yIntercept: string;
    }) => string;
    // Used when the points are positioned so that no exponential curve can be
    // drawn (e.g. the asymptote sits between them), so nothing is plotted.
    srExponentialNoCurve: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteY,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        asymptoteY: string;
    }) => string;
    srExponentialPoint: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srExponentialYIntercept: ({yIntercept}: {yIntercept: string}) => string;
    srInteractiveElements: ({elements}: {elements: string}) => string;
    srLinearGrabHandle: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
    }) => string;
    srLinearGraph: string;
    srLinearGraphBothIntercepts: ({
        xIntercept,
        yIntercept,
    }: {
        xIntercept: string;
        yIntercept: string;
    }) => string;
    srLinearGraphOriginIntercept: string;
    srLinearGraphPoints: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
    }) => string;
    srLinearGraphSlopeDecreasing: string;
    srLinearGraphSlopeHorizontal: string;
    srLinearGraphSlopeIncreasing: string;
    srLinearGraphSlopeVertical: string;
    srLinearGraphXOnlyIntercept: ({xIntercept}: {xIntercept: string}) => string;
    srLinearGraphYOnlyIntercept: ({yIntercept}: {yIntercept: string}) => string;
    srLinearSystemGrabHandle({
        lineNumber,
        point1X,
        point1Y,
        point2X,
        point2Y,
    }: {
        lineNumber: number;
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
    }): string;
    srLinearSystemGraph: string;
    srLinearSystemIntersection({x, y}: {x: string; y: string}): string;
    srLinearSystemParallel: string;
    srLinearSystemPoint({
        lineNumber,
        pointLabel,
        x,
        y,
    }: {
        lineNumber: number;
        pointLabel: string;
        x: string;
        y: string;
    }): string;
    srLinearSystemPoints: ({
        lineNumber,
        point1X,
        point1Y,
        point2X,
        point2Y,
    }: {
        lineNumber: number;
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
    }) => string;
    srLogarithmAsymptote: ({asymptoteX}: {asymptoteX: string}) => string;
    srLogarithmDescriptionLeftNeg: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteX,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        asymptoteX: string;
    }) => string;
    srLogarithmDescriptionLeftPos: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteX,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        asymptoteX: string;
    }) => string;
    srLogarithmDescriptionRightNeg: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteX,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        asymptoteX: string;
    }) => string;
    srLogarithmDescriptionRightPos: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteX,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        asymptoteX: string;
    }) => string;
    srLogarithmGraph: string;
    srLogarithmInteractiveElements: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteX,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        asymptoteX: string;
    }) => string;
    srLogarithmIntercepts: ({
        xIntercept,
        yIntercept,
    }: {
        xIntercept: string;
        yIntercept: string;
    }) => string;
    srLogarithmNoCurve: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        asymptoteX,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        asymptoteX: string;
    }) => string;
    srLogarithmPoint: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srLogarithmToLeftOfAsymptote: string;
    srLogarithmToRightOfAsymptote: string;
    srLogarithmXIntercept: ({xIntercept}: {xIntercept: string}) => string;
    srMultipleSegmentGraphAriaLabel: ({
        countOfSegments,
    }: {
        countOfSegments: number;
    }) => string;
    srMultipleSegmentGraphEndpointAriaLabel: ({
        pointLabel,
        x,
        y,
        indexOfSegment,
    }: {
        pointLabel: string;
        x: string;
        y: string;
        indexOfSegment: number;
    }) => string;
    srMultipleSegmentIndividualLabel: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        indexOfSegment,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        indexOfSegment: number;
    }) => string;
    srNoInteractiveElements: string;
    srPointAtCoordinates: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srPolygonElementsNum: ({num}: {num: number}) => string;
    srPolygonElementsOne: string;
    srPolygonGraph: string;
    srPolygonGraphCoordinatePlane: string;
    srPolygonGraphPointsNum: ({num}: {num: number}) => string;
    srPolygonGraphPointsOne: string;
    srPolygonSideLength: ({
        pointNum,
        length,
    }: {
        pointNum: number;
        length: string;
    }) => string;
    srPolygonSideLengthApprox: ({
        pointNum,
        length,
    }: {
        pointNum: number;
        length: string;
    }) => string;
    srQuadraticFaceDown: string;
    srQuadraticFaceUp: string;
    srQuadraticGraph: string;
    srQuadraticGraphVertexOrigin: string;
    srQuadraticGraphVertexQuadrant: ({quadrant}: {quadrant: number}) => string;
    srQuadraticGraphVertexXAxis: string;
    srQuadraticGraphVertexYAxis: string;
    srQuadraticInteractiveElements: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
        point3X,
        point3Y,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
        point3X: string;
        point3Y: string;
    }) => string;
    srQuadraticOneXIntercept: ({intercept}: {intercept: string}) => string;
    srQuadraticPointAxis: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srQuadraticPointOrigin: ({pointLabel}: {pointLabel: string}) => string;
    srQuadraticPointQuadrant: ({
        pointLabel,
        x,
        y,
        quadrant,
    }: {
        pointLabel: string;
        x: string;
        y: string;
        quadrant: number;
    }) => string;
    srQuadraticTwoXIntercepts: ({
        intercept1,
        intercept2,
    }: {
        intercept1: string;
        intercept2: string;
    }) => string;
    srQuadraticYIntercept: ({intercept}: {intercept: string}) => string;
    srRayEndpoint: ({x, y}: {x: string; y: string}) => string;
    srRayEndpointWithLabel: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srRayGrabHandle: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
    }) => string;
    srRayGraph: string;
    srRayPoints: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
    }) => string;
    srRayTerminalPoint: ({x, y}: {x: string; y: string}) => string;
    srRayTerminalPointWithLabel: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srSegmentGrabHandle: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
    }) => string;
    srSegmentLength: ({length}: {length: string}) => string;
    srSingleSegmentGraphAriaLabel: string;
    srSingleSegmentGraphEndpointAriaLabel: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srSingleSegmentLabel: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
    }) => string;
    srSinusoidDescription: ({
        minValue,
        maxValue,
        cycleStart,
        cycleEnd,
    }: {
        minValue: string;
        maxValue: string;
        cycleStart: string;
        cycleEnd: string;
    }) => string;
    srSinusoidFlatPoint: ({x, y}: {x: string; y: string}) => string;
    srSinusoidFlatPointWithLabel: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srSinusoidGraph: string;
    srSinusoidInteractiveElements: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
    }) => string;
    srSinusoidMaxPoint: ({x, y}: {x: string; y: string}) => string;
    srSinusoidMaxPointWithLabel: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srSinusoidMinPoint: ({x, y}: {x: string; y: string}) => string;
    srSinusoidMinPointWithLabel: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srSinusoidRootPoint: ({x, y}: {x: string; y: string}) => string;
    srSinusoidRootPointWithLabel: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srTangentAsymptotes: ({
        leftAsymptote,
        rightAsymptote,
    }: {
        leftAsymptote: string;
        rightAsymptote: string;
    }) => string;
    srTangentControlPoint: ({x, y}: {x: string; y: string}) => string;
    srTangentControlPointWithLabel: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srTangentDecreasing: ({period}: {period: string}) => string;
    srTangentDescriptionPoints: ({
        inflectionX,
        inflectionY,
        controlX,
        controlY,
    }: {
        inflectionX: string;
        inflectionY: string;
        controlX: string;
        controlY: string;
    }) => string;
    srTangentGraph: string;
    srTangentIncreasing: ({period}: {period: string}) => string;
    srTangentInflectionPoint: ({x, y}: {x: string; y: string}) => string;
    srTangentInflectionPointWithLabel: ({
        pointLabel,
        x,
        y,
    }: {
        pointLabel: string;
        x: string;
        y: string;
    }) => string;
    srTangentInteractiveElements: ({
        point1X,
        point1Y,
        point2X,
        point2Y,
    }: {
        point1X: string;
        point1Y: string;
        point2X: string;
        point2Y: string;
    }) => string;
    srVectorGrabHandle: ({
        tailX,
        tailY,
        headX,
        headY,
    }: {
        tailX: string;
        tailY: string;
        headX: string;
        headY: string;
    }) => string;
    srVectorGraph: string;
    srVectorHeadPoint: ({x, y}: {x: string; y: string}) => string;
    srVectorMagnitudeDirection: ({
        magnitude,
        direction,
    }: {
        magnitude: string;
        direction: string;
    }) => string;
    srVectorPoints: ({
        tailX,
        tailY,
        headX,
        headY,
    }: {
        tailX: string;
        tailY: string;
        headX: string;
        headY: string;
    }) => string;
};

/** The strings, and the locale numbers are formatted in. */
export type GraphI18n = {
    strings: GraphStrings;
    locale: string;
};
