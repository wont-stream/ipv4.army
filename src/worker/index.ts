import type { Request as WorkerRequest, ExecutionContext } from "@cloudflare/workers-types"
import { type Format, makeBadge } from "badge-maker";
import { defaultHeaders } from "../data/defaultHeaders";
import { checkURL } from "../util/checkURL";
import { getWorkerParams } from "../util/getParams";
import { materialDynamicColors } from "../util/mdc";
import { workerMiddleware } from "../util/middleware";

const routes = {
		/*"/api/color": async (req: WorkerRequest) => {
			const middlewareResult = workerMiddleware(req);
			if (middlewareResult) return middlewareResult;

			const { src, color } = getWorkerParams(req, ["src", "color"]);

			const value = src ?? color;

			if (!value)
				return new Response("Missing src or color parameter", { status: 400 });

			if (src && !checkURL(src))
				return new Response("Unauthorized", { status: 403 });


			return new Response(await materialDynamicColors({ src, color }), {
				headers: {
					...defaultHeaders,
					"Content-Type": "text/plain",
				},
			});
		},*/

		"/api/placeholder": async (req: WorkerRequest) => {
			const middlewareResult = workerMiddleware(req);
			if (middlewareResult) return middlewareResult;

			const { src } = getWorkerParams(req, ["src"]);

			if (!src) return new Response("Missing src parameter", { status: 400 });
			if (!checkURL(src)) {
				return new Response("Unauthorized", { status: 403 });
			}

	const full = `https://wsrv.nl?${new URLSearchParams({
		output: "png",
		url: src ?? "",
		w: "32",
		h: "32",
	})}`;

			return Response.redirect(full)
		},

		"/api/badge": async (req: WorkerRequest) => {
			const { searchParams } = new URL(req.url);

			return new Response(
				makeBadge(searchParams.toJSON() as unknown as Format),
				{
					headers: {
						...defaultHeaders,
						"Content-Type": "image/svg+xml",
					},
				},
			);
		},

		"/api/ok": new Response(),

		"/r/:key": async () => {
			const urlKey = "https://ipv4.army";
			if (!urlKey) return Response.redirect("/", 307);

			const url = new URL(urlKey);
			url.searchParams.set("ref", "ipv4.army");

			return Response.redirect(url, 307);
		},
	}

const fetch = async (request: WorkerRequest, _env: {}, _ctx: ExecutionContext): Promise<Response> => {
		const url = new URL(request.url);

		if (url.pathname.startsWith("/api/")) {
			const route = (Object.keys(routes) as (keyof typeof routes)[]).find((route) =>
				url.pathname.startsWith(route),
			);

			if (route) {
				const handler = routes[route];
				return typeof handler === "function" ? await handler(request) : handler;
			}
		}

		return new Response("Not Found", { status: 404 });
	}

	export default {fetch}