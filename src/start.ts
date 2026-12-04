import { createStart, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";

function logRequestError(request: Request, error: unknown) {
  const details =
    error instanceof Error
      ? { name: error.name, message: error.message, stack: error.stack }
      : { value: String(error) };
  console.error("[ssr] Request failed", {
    method: request.method,
    path: new URL(request.url).pathname,
    error: details,
  });
}

const errorMiddleware = createMiddleware().server(async ({ next, request }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      const statusCode = error.statusCode;
      if (typeof statusCode !== "number" || statusCode >= 500) {
        logRequestError(request, error);
      }
      throw error;
    }
    logRequestError(request, error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware],
}));
