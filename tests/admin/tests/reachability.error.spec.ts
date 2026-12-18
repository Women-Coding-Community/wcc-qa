import { expect } from "@playwright/test";
import { test } from "helpers/fixtures";
import { formatAdminReachabilityError } from "helpers/environment/reachability.error";

const route = "http://localhost:3000/login";
const help = "Check ADMIN_BASE_URL and start the application stack with npm run env:up.";

test("ADMIN-REACH-01: Preserves an Error message", { tag: "@regression" }, () => {
	const message = formatAdminReachabilityError(route, help, new Error("connect ECONNREFUSED 127.0.0.1:3000"));

	expect(message).toBe(
		"Admin frontend is unreachable at http://localhost:3000/login (connect ECONNREFUSED 127.0.0.1:3000). " + help
	);
});

test("ADMIN-REACH-02: Preserves a non-Error value", { tag: "@regression" }, () => {
	const message = formatAdminReachabilityError(route, help, "socket hang up");

	expect(message).toBe("Admin frontend is unreachable at http://localhost:3000/login (socket hang up). " + help);
});

test("ADMIN-REACH-03: Strips query strings and auth headers from the detail", { tag: "@regression" }, () => {
	const message = formatAdminReachabilityError(
		route,
		help,
		new Error("GET http://localhost:3000/login?token=secret Authorization: Bearer abc123 failed")
	);

	expect(message).not.toContain("token=secret");
	expect(message).not.toContain("abc123");
	expect(message).not.toContain("Bearer");
	expect(message).toContain("http://localhost:3000/login");
	expect(message).toContain("Authorization: [redacted]");
});
