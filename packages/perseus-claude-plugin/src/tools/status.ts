import {libVersion} from "../version";

import type {McpServer} from "@modelcontextprotocol/server";

export function registerStatusTool(server: McpServer) {
    server.registerTool(
        "status",
        {
            title: "Perseus plugin status",
            description:
                "Reports that the Perseus plugin's MCP server is running " +
                "and its version. Use it to check that the server is " +
                "connected.",
            annotations: {readOnlyHint: true},
        },
        // Only the running server can receive this call, so there's no
        // failure path; if it's down, Claude Code reports the error.
        async () => ({
            content: [
                {
                    type: "text",
                    text:
                        "The Perseus MCP server is running " +
                        `(version ${libVersion}).`,
                },
            ],
        }),
    );
}
