import { test as base } from "@playwright/test";
import { BasePage } from "tests/admin/pages/base.page";
import { DashboardPage } from "tests/admin/pages/dashboard.page";
import { LoginPage } from "tests/admin/pages/login.page";
import { RoleSessionHelper } from "helpers/role-session.helper";
import { MentorEditPage } from "tests/admin/pages/mentor.edit.page";

export interface POMFixtures {
	basePage: BasePage;
	dashboardPage: DashboardPage;
	loginPage: LoginPage;
	roleSessionHelper: RoleSessionHelper;
	mentorEditPage: MentorEditPage;
}

export const test = base.extend<POMFixtures>({
	basePage: async ({ page }, use) => {
		await use(new BasePage(page));
	},
	dashboardPage: async ({ page }, use) => {
		await use(new DashboardPage(page));
	},
	loginPage: async ({ page }, use) => {
		await use(new LoginPage(page));
	},
	roleSessionHelper: async ({ browser, baseURL }, use) => {
		const helper = new RoleSessionHelper(browser, { baseURL });

		try {
			await use(helper);
		} finally {
			await helper.closeAll();
		}
	},
	mentorEditPage: async ({ page }, use) => {
		await use(new MentorEditPage(page));
	},
});
