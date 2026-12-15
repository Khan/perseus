/**
 * A stub MCP server with no tools, so Claude Code shows the plugin's server
 * as connected.
 *
 * TODO(PER-4751): Replace with the real server, built on the MCP SDK.
 */
import readline from "node:readline";

type Request = {
    id?: number | string;
    method: string;
    params?: {protocolVersion?: string};
};

function getResult(request: Request) {
    switch (request.method) {
        case "initialize":
            return {
                protocolVersion: request.params?.protocolVersion,
                capabilities: {},
                serverInfo: {name: "perseus-preview", version: "0.0.0"},
            };
        case "tools/list":
            return {tools: []};
        default:
            return {};
    }
}

// The stdio transport sends one JSON-RPC message per line, and the server
// exits when stdin closes.
readline.createInterface({input: process.stdin}).on("line", (line) => {
    const request: Request = JSON.parse(line);
    // Notifications have no id and get no reply.
    if (request.id === undefined) {
        return;
    }
    const response = {
        jsonrpc: "2.0",
        id: request.id,
        result: getResult(request),
    };
    process.stdout.write(JSON.stringify(response) + "\n");
});
