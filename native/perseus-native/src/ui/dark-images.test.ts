import {invertsInDarkMode} from "./dark-images";

describe("invertsInDarkMode", () => {
    it.each([
        "https://cdn.kastatic.org/ka-content-images/abc.png",
        "https://cdn.kastatic.org/images/perseus/protractor.svg",
        "web+graphie://ka-perseus-graphie.s3.amazonaws.com/abc",
    ])("inverts %s, as web Perseus does", (url) => {
        // Arrange, Act, Assert
        expect(invertsInDarkMode(url)).toBe(true);
    });

    it.each([
        "https://cdn.kastatic.org/ka-perseus-images/abc.jpg",
        "https://cdn.kastatic.org/ka-content-images/abc.png?dark-mode=off",
        "web+graphie://ka-perseus-graphie.s3.amazonaws.com/abc?dark-mode=off",
    ])("leaves %s as it is", (url) => {
        // Arrange, Act, Assert
        expect(invertsInDarkMode(url)).toBe(false);
    });
});
