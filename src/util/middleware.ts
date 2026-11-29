import type { Request as WorkerRequest, ExecutionContext } from "@cloudflare/workers-types"
import { allowedOrigins } from "@/data/allowedOrigins";

export const middleware = (req: Bun.BunRequest<"/*">) => {
	if (!allowedOrigins.includes(req.headers.get("origin"))) {
		return new Response("Unauthorized", { status: 403 });
	}
};

export const workerMiddleware = (req: WorkerRequest) => {
	if (!allowedOrigins.includes(req.headers.get("origin"))) {
		return new Response("Unauthorized", { status: 403 });
	}
};
