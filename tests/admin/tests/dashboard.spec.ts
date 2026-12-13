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

	test("opens two users in separate saved sessions", async ({ roleSessionHelper, baseURL }) => {
		const mentorPage = await roleSessionHelper.open(Role.MENTOR);
		const adminPage = await roleSessionHelper.open(Role.ADMIN);

		await Promise.all([
			mentorPage.goto(new URL("/admin", baseURL).toString()),
			adminPage.goto(new URL("/admin", baseURL).toString()),
		]);

		await expect(mentorPage.getByRole("heading", { name: "Dashboard" })).toBeVisible();

		await expect(adminPage.getByRole("heading", { name: "Dashboard" })).toBeVisible();
	});
});
