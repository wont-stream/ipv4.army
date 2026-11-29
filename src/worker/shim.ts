import worker from "./"

Bun.serve({
    fetch: async (req) => {
        return await worker.fetch(req as unknown as Parameters<typeof worker.fetch>[0], { }, {
            waitUntil: (promise: Promise<void>) => promise,
            passThroughOnException: () => { },
            exports: {},
            props: {},
            mapVirtualHost: () => "",
            tracing: {
                enterSpan: <T,>() => ({ end: () => { } }) as T,
                startActiveSpan: <T,>() => ({ end: () => { } }) as T,
                startSpan: <T,>() => ({ end: () => { } }) as T,
                getActiveSpan: <T,>() => ({} as T),
                withActiveSpan: <T,>() => ({} as T),
                Span: class {
                    end() { }
                // biome-ignore lint/suspicious/noExplicitAny: im not making a full shim omg
                } as any,
            },
            abort: () => { },
        }
        );
    }
})