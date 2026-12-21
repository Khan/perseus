/**
 * @rstest-environment node
 */
import fs from "node:fs";
import net from "node:net";
import {tmpdir} from "node:os";
import path from "node:path";

import {startPreviewServer} from "../preview-server/start-preview-server";

const MAX_PORT_ATTEMPTS = 10;
const INVALID_PORT = 65536;

// Each test takes its own ports: fetch keeps connections alive, and reusing
// one to a server an earlier test closed fails with ECONNRESET.
let nextBasePort = 45754;
function takePortRange(): number {
    const basePort = nextBasePort;
    nextBasePort += MAX_PORT_ATTEMPTS;
    return basePort;
}

describe("startPreviewServer", () => {
    let pageDir: string;
    const openServers: Array<{close: () => Promise<void>}> = [];
    const heldPorts: net.Server[] = [];

    beforeAll(() => {
        pageDir = fs.mkdtempSync(path.join(tmpdir(), "preview-page-"));
        fs.writeFileSync(path.join(pageDir, "index.html"), "<h1>Test</h1>");
    });

    afterEach(async () => {
        await Promise.all(openServers.splice(0).map((s) => s.close()));
        await Promise.all(
            heldPorts
                .splice(0)
                .map(
                    (s) =>
                        new Promise<void>((resolve) =>
                            s.close(() => resolve()),
                        ),
                ),
        );
    });

    afterAll(() => {
        fs.rmSync(pageDir, {recursive: true});
    });

    async function start(basePort: number) {
        const server = await startPreviewServer(pageDir, basePort);
        openServers.push(server);
        return server;
    }

    async function holdPort(port: number): Promise<void> {
        const server = net.createServer();
        heldPorts.push(server);
        await new Promise<void>((resolve, reject) => {
            server.once("error", reject);
            server.listen(port, "127.0.0.1", () => resolve());
        });
    }

    async function logIn(url: string): Promise<string> {
        const response = await fetch(url, {redirect: "manual"});
        return response.headers.get("set-cookie")?.split(";")[0] ?? "";
    }

    it("returns a URL that logs in and serves the page", async () => {
        // Arrange
        const server = await start(takePortRange());

        // Act
        const cookie = await logIn(server.url);
        const page = await fetch(new URL("/", server.url), {headers: {cookie}});

        // Assert
        expect(page.status).toBe(200);
    });

    it("gives each server a different token", async () => {
        // Arrange
        const basePort = takePortRange();

        // Act
        const first = await start(basePort);
        const second = await start(basePort);

        // Assert
        expect(new URL(first.url).searchParams.get("token")).not.toBe(
            new URL(second.url).searchParams.get("token"),
        );
    });

    it("uses the next port when the base port is busy", async () => {
        // Arrange
        const basePort = takePortRange();
        await holdPort(basePort);

        // Act
        const server = await start(basePort);

        // Assert
        expect(new URL(server.url).port).toBe(String(basePort + 1));
    });

    it("throws when every port in the range is busy", async () => {
        // Arrange
        const basePort = takePortRange();
        for (let i = 0; i < MAX_PORT_ATTEMPTS; i++) {
            await holdPort(basePort + i);
        }

        // Act
        const starting = startPreviewServer(pageDir, basePort);

        // Assert
        await expect(starting).rejects.toThrow(
            `No free port from ${basePort} to ${basePort + 9}`,
        );
    });

    it("reports an error other than a busy port without retrying", async () => {
        // Arrange, Act
        const starting = startPreviewServer(pageDir, INVALID_PORT);

        // Assert
        await expect(starting).rejects.toMatchObject({
            code: "ERR_SOCKET_BAD_PORT",
        });
    });

    it("opens an event stream", async () => {
        // Arrange
        const server = await start(takePortRange());
        const cookie = await logIn(server.url);

        // Act
        const response = await fetch(new URL("/events", server.url), {
            headers: {cookie},
        });
        const {value} = await response.body!.getReader().read();

        // Assert
        expect(response.headers.get("content-type")).toBe("text/event-stream");
        expect(new TextDecoder().decode(value)).toBe(": connected\n\n");
    });

    it("closes while an event stream is still open", async () => {
        // Arrange
        const server = await startPreviewServer(pageDir, takePortRange());
        const cookie = await logIn(server.url);
        const response = await fetch(new URL("/events", server.url), {
            headers: {cookie},
        });
        await response.body!.getReader().read();

        // Act
        const closing = server.close();

        // Assert
        await expect(closing).resolves.toBeUndefined();
    });
});
