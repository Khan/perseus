import {InMemoryTransport} from "@modelcontextprotocol/server";
import {serveStdio} from "@modelcontextprotocol/server/stdio";

import type {JSONRPCMessage, McpServer} from "@modelcontextprotocol/server";

const PROTOCOL_VERSION = "2026-07-28";

export async function sendRequest(
    createServer: () => McpServer,
    method: string,
    params: Record<string, unknown> = {},
): Promise<JSONRPCMessage> {
    const [client, server] = InMemoryTransport.createLinkedPair();
    const handle = serveStdio(createServer, {transport: server});
    await client.start();

    const response = new Promise<JSONRPCMessage>((resolve) => {
        client.onmessage = resolve;
    });
    await client.send({
        jsonrpc: "2.0",
        id: 1,
        method,
        params: {
            ...params,
            _meta: {
                "io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,
                "io.modelcontextprotocol/clientCapabilities": {},
            },
        },
    });
    const message = await response;
    await handle.close();

    return message;
}
