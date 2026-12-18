// Client-side error reporting hook. Extend this to forward errors to an
// external monitoring service (e.g. Sentry) if the project adopts one.
export function reportError(error: unknown, context: Record<string, unknown> = {}) {
  console.error("[App error]", error, context);
}
