import {libVersion} from "../version";

import type {McpServer} from "@modelcontextprotocol/server";

export function registerStatusTool(server: McpServer) {
    server.registerTool(
        "status",
        {
            title: "Perseus preview status",
            description:
                "Reports that the Perseus preview server is running and " +
                "its version. Use it to check that the plugin's MCP server " +
                "is connected.",
            annotations: {readOnlyHint: true},
        },
        // Only the running server can receive this call, so there's no
        // failure path; if it's down, Claude Code reports the error.
        async () => ({
            content: [
                {
                    type: "text",
                    text:
                        "The Perseus preview server is running " +
                        `(version ${libVersion}).`,
                },
            ],
        }),
    );
}
