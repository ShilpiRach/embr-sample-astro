import type { APIRoute } from "astro";

export const prerender = false;

export const GET: APIRoute = ({ url, request }) =>
  Response.json({
    origin: url.origin,
    host: request.headers.get("host"),
    forwardedHost: request.headers.get("x-forwarded-host"),
    forwardedProto: request.headers.get("x-forwarded-proto"),
  });