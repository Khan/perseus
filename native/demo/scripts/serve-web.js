/**
 * Serves the exported web build for the Playwright tests. Paths that
 * aren't files get index.html, so the app's routes load directly.
 *
 * Usage: node scripts/serve-web.js <dir> <port>
 */
const fs = require("fs");
const http = require("http");
const path = require("path");

const [root = "dist", port = "8099"] = process.argv.slice(2);
const types = {
    ".html": "text/html",
    ".js": "application/javascript",
    ".json": "application/json",
    ".wasm": "application/wasm",
    ".png": "image/png",
    ".ttf": "font/ttf",
    ".otf": "font/otf",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
};

http.createServer((req, res) => {
    const url = decodeURIComponent((req.url ?? "/").split("?")[0]);
    const base = path.resolve(root);
    let file = path.resolve(base, "." + url);
    if (
        !file.startsWith(base) ||
        !fs.existsSync(file) ||
        fs.statSync(file).isDirectory()
    ) {
        file = path.join(base, "index.html");
    }
    res.writeHead(200, {
        "Content-Type": types[path.extname(file)] ?? "application/octet-stream",
    });
    fs.createReadStream(file).pipe(res);
}).listen(Number(port));
