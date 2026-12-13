import type { Browser, BrowserContext, BrowserContextOptions, Page } from "@playwright/test";
import path from "node:path";
import { USERS, Role } from "helpers/datafactory/constants/roles.data";

export class RoleSessionHelper {
	private readonly contexts: BrowserContext[] = [];

	constructor(
		private readonly browser: Browser,
		private readonly contextOptions: BrowserContextOptions
	) {}
	async open(role: Role): Promise<Page> {
		const storageState = path.resolve(USERS[role].storageState);

		const context = await this.browser.newContext({
			storageState,
			...this.contextOptions,
		});

		this.contexts.push(context);

		return context.newPage();
	}

	async closeAll(): Promise<void> {
		await Promise.all(this.contexts.map(context => context.close()));
		this.contexts.length = 0;
	}
}
