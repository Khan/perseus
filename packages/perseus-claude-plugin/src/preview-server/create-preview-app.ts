import {createHash, timingSafeEqual} from "node:crypto";
import {PassThrough} from "node:stream";

import {fastifyCookie} from "@fastify/cookie";
import {fastifyStatic} from "@fastify/static";
import Fastify from "fastify";

import type {FastifyInstance} from "fastify";

const ALLOWED_HOSTNAMES = new Set(["localhost", "127.0.0.1", "[::1]"]);
const TOKEN_QUERY_PARAM = "token";
const EVENTS_PATH = "/events";
// Only used to parse request.url
const URL_BASE = "http://127.0.0.1";

type Options = {
    pageDir: string;
    token: string;
    port: number;
};

export function createPreviewApp({
    pageDir,
    token,
    port,
}: Options): FastifyInstance {
    // Browsers share cookies across ports on the same host, so each
    // session's server needs its own name or they'd overwrite each other.
    const cookieName = `perseus-preview-${port}`;

    // Shutting down the server waits for open connections to finish, and an
    // event stream never finishes. This closes them instead, so the server can
    // stop.
    const app = Fastify({forceCloseConnections: true});

    app.register(fastifyCookie);

    // Blocks DNS rebinding: a page on another domain that resolves to
    // 127.0.0.1 still sends its own Host.
    app.addHook("onRequest", (request, reply, done) => {
        if (!ALLOWED_HOSTNAMES.has(request.hostname)) {
            reply.code(403).send();
            return;
        }
        done();
    });

    app.addHook("onRequest", (request, reply, done) => {
        const queryToken = new URL(request.url, URL_BASE).searchParams.get(
            TOKEN_QUERY_PARAM,
        );

        if (queryToken !== null) {
            if (!tokensMatch(queryToken, token)) {
                reply.code(403).send();
                return;
            }
            // Always "/", never built from the request: some paths, such
            // as "/.//evil.com", would otherwise redirect to another site.
            reply
                .setCookie(cookieName, token, {
                    httpOnly: true,
                    sameSite: "lax",
                    path: "/",
                })
                .redirect("/");
            return;
        }

        if (!tokensMatch(request.cookies[cookieName] ?? "", token)) {
            reply.code(403).send();
            return;
        }
        done();
    });

    app.register(fastifyStatic, {root: pageDir});

    app.get(EVENTS_PATH, (_, reply) => {
        const events = new PassThrough();
        events.write(": connected\n\n");
        reply
            .header("content-type", "text/event-stream")
            .header("cache-control", "no-cache")
            .send(events);
    });

    return app;
}

// timingSafeEqual needs equal-length inputs, so both sides are hashed
// first, as webapp's gsm-secret.ts does.
function tokensMatch(given: string, expected: string): boolean {
    const hash = (value: string) => createHash("sha256").update(value).digest();
    return timingSafeEqual(hash(given), hash(expected));
}
