import type { APIRoute } from "astro";

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const destination = new URL("/session", url);
  destination.searchParams.set("q", url.searchParams.get("q") ?? "none");
  return new Response(null, { status: 303, headers: { Location: destination.href } });
};