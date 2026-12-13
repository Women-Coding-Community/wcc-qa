import { test as base } from "@playwright/test";
import { BasePage } from "tests/admin/pages/base.page";
import { LoginPage } from "tests/admin/pages/login.page";
import { RoleSessionHelper } from "helpers/role-session.helper";

export interface POMFixtures {
	basePage: BasePage;
	loginPage: LoginPage;
	roleSessionHelper: RoleSessionHelper;
}

export const test = base.extend<POMFixtures>({
	basePage: async ({ page }, use) => {
		await use(new BasePage(page));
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
});
