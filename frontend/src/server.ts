import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { banner, error as logError, info } from "./lib/logger";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;
let requestCounter = 0;

banner([
  "NPY FRONTEND STARTING - Resume UI",
  `Service: ${(import.meta.env.VITE_SERVICE_NAME as string | undefined) ?? "frontend"}`,
  `Mode: ${import.meta.env.MODE ?? "development"}`,
]);

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => ((m as { default?: ServerEntry }).default ?? (m as unknown as ServerEntry)),
    );
  }
  return serverEntryPromise;
}

function brandedErrorResponse(): Response {
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isCatastrophicSsrErrorBody(body: string, responseStatus: number): boolean {
  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return false;
  }

  if (!payload || Array.isArray(payload) || typeof payload !== "object") {
    return false;
  }

  const fields = payload as Record<string, unknown>;
  const expectedKeys = new Set(["message", "status", "unhandled"]);
  if (!Object.keys(fields).every((key) => expectedKeys.has(key))) {
    return false;
  }

  return (
    fields.unhandled === true &&
    fields.message === "HTTPError" &&
    (fields.status === undefined || fields.status === responseStatus)
  );
}

function capturedErrorMessage() {
  const error = consumeLastCapturedError();
  return error instanceof Error ? error.message : error ? String(error) : undefined;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isCatastrophicSsrErrorBody(body, response.status)) {
    return response;
  }

  logError("SSR catastrophic response", {
    message: capturedErrorMessage() ?? `h3 swallowed SSR error: ${body}`,
    status: response.status,
  });
  return brandedErrorResponse();
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const requestId = ++requestCounter;
    const startedAt = Date.now();

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalizedResponse = await normalizeCatastrophicSsrResponse(response);
      info(`SSR ${request.method} ${new URL(request.url).pathname} -> ${normalizedResponse.status} (${Date.now() - startedAt}ms)`, {
        requestId,
      });
      return normalizedResponse;
    } catch (error) {
      logError("SSR request failure", {
        requestId,
        message: error instanceof Error ? error.message : String(error),
      });
      return brandedErrorResponse();
    }
  },
};
