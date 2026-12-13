import { expect } from "@playwright/test";
import { test } from "helpers/fixtures";
import { USERS, Role } from "helpers/datafactory/constants/roles.data";

test.use({ storageState: USERS[Role.MENTOR].storageState });

test.describe("Dashboard Page Test", () => {
	test("Dashboard loads after navigating to root", { tag: "@smoke" }, async ({ page, loginPage }) => {
		await loginPage.navigateToURL("/");

		await expect(page).toHaveURL(/\/admin$/);
		await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
	});

	test("opens two users in separate saved sessions", async ({ roleSessionHelper }) => {
		const mentorPage = await roleSessionHelper.open(Role.MENTOR);
		const adminPage = await roleSessionHelper.open(Role.ADMIN);

		await Promise.all([mentorPage.goto("/admin"), adminPage.goto("/admin")]);

		// Verify mentor navigation
		await expect(mentorPage.getByRole("link", { name: "My Profile" })).toBeVisible();

		// Verify admin navigation
		await expect(adminPage.getByRole("link", { name: "Users" })).toBeVisible();

		// Navigate mentor to their profile
		await mentorPage.getByRole("link", { name: "My Profile" }).click();

		await expect(mentorPage).toHaveURL(/\/admin\/mentor\/profile/);

		await expect(mentorPage.locator('input[name="email"]')).toHaveValue(USERS[Role.MENTOR].email);

		// Confirm admin session remains independent
		await expect(adminPage).toHaveURL(/\/admin$/);

		await expect(adminPage.getByRole("link", { name: "Users" })).toBeVisible();
	});
});
