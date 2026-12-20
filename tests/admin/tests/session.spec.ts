import { expect } from "@playwright/test";
import { test } from "helpers/fixtures";
import { USERS, Role } from "helpers/datafactory/constants/roles.data";

test.describe("ADMIN-SESSION-01: Session Management", () => {
	test("Opens two users in separate saved sessions", { tag: "@regression" }, async ({ roleSessionHelper }) => {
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
		await expect(mentorPage.getByRole("textbox", { name: "Email" })).toHaveValue(USERS[Role.MENTOR].email);

		// Confirm admin session remains independent
		await expect(adminPage).toHaveURL(/\/admin$/);

		await expect(adminPage.getByRole("link", { name: "Users" })).toBeVisible();
	});
});
