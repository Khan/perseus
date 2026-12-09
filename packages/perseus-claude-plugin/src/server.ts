/**
 * Stand-in for the plugin's MCP server, which replaces it in PER-4751. It
 * stays running until Claude Code closes stdin, so the bundle, launcher and
 * `.mcp.json` can be tested end to end. It doesn't speak MCP, so Claude Code
 * reports the server as failed to connect.
 */
process.stderr.write(`perseus stub running on Node ${process.version}\n`);
process.stdin.resume();
process.stdin.on("end", () => process.exit(0));
