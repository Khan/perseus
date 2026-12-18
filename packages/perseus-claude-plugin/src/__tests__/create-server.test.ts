/**
 * @rstest-environment node
 */
import {sendRequest} from "../__testutils__/send-request";

const VERSION = "1.2.3";

rs.doMock("../version", () => ({libVersion: VERSION}));
const {createServer} = await import("../create-server");

// Integration tests: each sends a real MCP request through the SDK, so they
// check what Claude Code would see, not createServer's internals.
describe("createServer", () => {
    it("reports its name and version in server/discover", async () => {
        // Arrange, Act
        const response = await sendRequest(createServer, "server/discover");

        // Assert
        expect(response).toMatchObject({
            result: {
                _meta: {
                    "io.modelcontextprotocol/serverInfo": {
                        name: "perseus-preview",
                        version: VERSION,
                    },
                },
            },
        });
    });

    it("lists the status tool", async () => {
        // Arrange, Act
        const response = await sendRequest(createServer, "tools/list");

        // Assert
        expect(response).toMatchObject({
            result: {tools: [{name: "status"}]},
        });
    });

    it("returns its version from the status tool", async () => {
        // Arrange, Act
        const response = await sendRequest(createServer, "tools/call", {
            name: "status",
            arguments: {},
        });

        // Assert
        expect(response).toMatchObject({
            result: {
                content: [
                    {
                        type: "text",
                        text:
                            "The Perseus preview server is running " +
                            `(version ${VERSION}).`,
                    },
                ],
            },
        });
    });
});
