import { type Request, type Response } from "express";
import client from "prom-client";

const registry = new client.Registry();

client.collectDefaultMetrics({ registry });

const httpRequestDurationSeconds = new client.Histogram({
    name: "http_request_duration_seconds",
    help: "HTTP request duration in seconds.",
    labelNames: ["method", "route", "status_code"],
    buckets: [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5],
    registers: [registry],
});

const httpRequestsTotal = new client.Counter({
    name: "http_requests_total",
    help: "Total number of HTTP requests.",
    labelNames: ["method", "route", "status_code"],
    registers: [registry],
});

const cacheOperationsTotal = new client.Counter({
    name: "cache_operations_total",
    help: "Total cache operations grouped by operation and outcome.",
    labelNames: ["operation", "outcome"],
    registers: [registry],
});

const authAttemptsTotal = new client.Counter({
    name: "auth_attempts_total",
    help: "Total authentication attempts grouped by outcome.",
    labelNames: ["outcome"],
    registers: [registry],
});

export function recordHttpRequest(
    method: string,
    route: string,
    statusCode: number,
    durationSeconds: number
) {
    httpRequestsTotal.inc({
        method,
        route,
        status_code: String(statusCode),
    });

    httpRequestDurationSeconds.observe(
        {
            method,
            route,
            status_code: String(statusCode),
        },
        durationSeconds
    );
}

export function recordCacheOperation(
    operation: string,
    outcome: "hit" | "miss" | "set" | "error"
) {
    cacheOperationsTotal.inc({
        operation,
        outcome,
    });
}

export function recordAuthAttempt(outcome: "success" | "failure") {
    authAttemptsTotal.inc({
        outcome,
    });
}

export async function metricsText() {
    return registry.metrics();
}

export async function metricsHandler(
    req: Request,
    res: Response
) {
    res.setHeader("Content-Type", registry.contentType);
    res.end(await metricsText());
}
