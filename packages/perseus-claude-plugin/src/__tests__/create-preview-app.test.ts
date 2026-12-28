/**
 * @rstest-environment node
 */
import fs from "node:fs";
import {tmpdir} from "node:os";
import path from "node:path";

import {createPreviewApp} from "../preview-server/create-preview-app";

const TOKEN = "test-token";
const PORT = 4754;
const COOKIE_NAME = `perseus-preview-${PORT}`;
const VALID_COOKIE = `${COOKIE_NAME}=${TOKEN}`;
const HOST = `127.0.0.1:${PORT}`;
const PAGE_HTML = "<h1>Test page</h1>";

describe("createPreviewApp", () => {
    let pageDir: string;

    beforeAll(() => {
        pageDir = fs.mkdtempSync(path.join(tmpdir(), "preview-page-"));
        fs.writeFileSync(path.join(pageDir, "index.html"), PAGE_HTML);
    });

    afterAll(() => {
        fs.rmSync(pageDir, {recursive: true});
    });

    function request(url: string, headers: Record<string, string> = {}) {
        const app = createPreviewApp({pageDir, token: TOKEN, port: PORT});
        return app.inject({url, headers: {host: HOST, ...headers}});
    }

    it("redirects a valid token to / and sets the session cookie", async () => {
        // Arrange, Act
        const response = await request(`/?token=${TOKEN}`);

        // Assert
        expect(response.statusCode).toBe(302);
        expect(response.headers.location).toBe("/");
        expect(response.headers["set-cookie"]).toBe(
            `${VALID_COOKIE}; Path=/; HttpOnly; SameSite=Lax`,
        );
    });

    it("rejects a wrong token", async () => {
        // Arrange, Act
        const response = await request("/?token=wrong");

        // Assert
        expect(response.statusCode).toBe(403);
    });

    it("serves the page with the session cookie", async () => {
        // Arrange, Act
        const response = await request("/", {cookie: VALID_COOKIE});

        // Assert
        expect(response.statusCode).toBe(200);
        expect(response.body).toBe(PAGE_HTML);
    });

    it.each([
        ["no cookie", {}],
        ["a wrong cookie", {cookie: `${COOKIE_NAME}=wrong`}],
        ["another port's cookie", {cookie: `perseus-preview-4755=${TOKEN}`}],
    ])("rejects a request with %s", async (_, headers) => {
        // Arrange, Act
        const response = await request("/", headers);

        // Assert
        expect(response.statusCode).toBe(403);
    });

    it.each(["localhost:4754", "127.0.0.1:4754", "[::1]:4754"])(
        "accepts Host %s",
        async (host) => {
            // Arrange, Act
            const response = await request("/", {host, cookie: VALID_COOKIE});

            // Assert
            expect(response.statusCode).toBe(200);
        },
    );

    it("rejects a Host from another domain, even with the cookie", async () => {
        // Arrange, Act
        const response = await request("/", {
            host: "evil.example:4754",
            cookie: VALID_COOKIE,
        });

        // Assert
        expect(response.statusCode).toBe(403);
    });
});
