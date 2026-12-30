import {serveStdio} from "@modelcontextprotocol/server/stdio";

import {createServer} from "./create-server";

// eslint-disable-next-line no-console
serveStdio(createServer, {onerror: (error) => console.error(error)});
