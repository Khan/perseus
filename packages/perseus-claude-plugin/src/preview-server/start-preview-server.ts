import {randomBytes} from "node:crypto";

import {createPreviewApp} from "./create-preview-app";

const HOST = "127.0.0.1";
const BASE_PORT = 4754;
const MAX_PORT_ATTEMPTS = 10;
const TOKEN_BYTES = 32;

type PreviewServer = {
    url: string;
    close: () => Promise<void>;
};

export async function startPreviewServer(
    pageDir: string,
    basePort = BASE_PORT,
): Promise<PreviewServer> {
    const token = randomBytes(TOKEN_BYTES).toString("base64url");
    const lastPort = basePort + MAX_PORT_ATTEMPTS - 1;

    for (let port = basePort; port <= lastPort; port++) {
        // A new app each try: a Fastify app reused after close() listens
        // again, but its next close() leaves the server running.
        const app = createPreviewApp({pageDir, token, port});
        try {
            await app.listen({host: HOST, port});
            return {
                url: `http://${HOST}:${port}/?token=${token}`,
                close: () => app.close(),
            };
        } catch (error) {
            await app.close();
            if (!isAddressInUse(error)) {
                throw error;
            }
        }
    }

    throw new Error(`No free port from ${basePort} to ${lastPort}`);
}

// Checks `code` instead of using `instanceof Error`, because the test runner
// gives each test file its own global `Error`. Errors that Node throws aren't
// instances of that copy, so `instanceof` would fail in tests.
function isAddressInUse(error: unknown): boolean {
    return (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "EADDRINUSE"
    );
}
