/**
 * Formats the admin frontend reachability failure, keeping the original
 * error detail so a refused connection can be told apart from a timeout.
 * Query strings and common secret headers are stripped so the message stays safe to log.
 */
export function formatAdminReachabilityError(route: string, help: string, error: unknown): string {
	const detail = sanitizeErrorDetail(error instanceof Error ? error.message : String(error));
	return "Admin frontend is unreachable at " + route + " (" + detail + "). " + help;
}

export function sanitizeErrorDetail(detail: string): string {
	return detail
		.replace(/\?[^?\s#]*/g, "")
		.replace(/(authorization|cookie|set-cookie|x-api-key)\s*[:=]\s*(?:bearer\s+)?[^\s,;]+/gi, "$1: [redacted]");
}
