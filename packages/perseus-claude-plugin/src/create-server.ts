import {McpServer} from "@modelcontextprotocol/server";

import {registerStatusTool} from "./tools/status";
import {libVersion} from "./version";

const SERVER_NAME = "perseus-preview";

export function createServer(): McpServer {
    const server = new McpServer({name: SERVER_NAME, version: libVersion});
    registerStatusTool(server);
    return server;
}
