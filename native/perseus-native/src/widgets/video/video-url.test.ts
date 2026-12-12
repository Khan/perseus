import {getVideoUrl} from "./video-url";

describe("getVideoUrl", () => {
    it("plays a KA video's slug through KA's embed page", () => {
        // Arrange, Act
        const url = getVideoUrl("biogeography-where-life-lives");

        // Assert
        expect(url).toBe(
            "https://www.khanacademy.org/embed_video" +
                "?slug=biogeography-where-life-lives&internal_video_only=1",
        );
    });

    it("uses a YouTube URL as it is", () => {
        // Arrange, Act
        const url = getVideoUrl("https://www.youtube.com/watch?v=abc");

        // Assert
        expect(url).toBe("https://www.youtube.com/watch?v=abc");
    });

    it("asks Vimeo not to track", () => {
        // Arrange, Act
        const url = getVideoUrl("https://vimeo.com/123?h=1");

        // Assert
        expect(url).toBe("https://vimeo.com/123?h=1&dnt=1");
    });
});
