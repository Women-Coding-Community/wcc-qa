import type { Browser, BrowserContext, BrowserContextOptions, Page } from "@playwright/test";
import path from "node:path";
import { USERS, Role } from "helpers/datafactory/constants/roles.data";

type PageObjectConstructor<T> = new (page: Page) => T;

export class RoleSessionHelper {
	private readonly contexts: BrowserContext[] = [];

	constructor(
		private readonly browser: Browser,
		private readonly contextOptions: BrowserContextOptions
	) {}
	async open(role: Role): Promise<Page>;
	async open<T>(role: Role, PageObject: PageObjectConstructor<T>): Promise<T>;
	async open<T>(role: Role, PageObject?: PageObjectConstructor<T>): Promise<Page | T> {
		const storageState = path.resolve(USERS[role].storageState);

		const context = await this.browser.newContext({
			storageState,
			...this.contextOptions,
		});

		this.contexts.push(context);

		const page = await context.newPage();

		return PageObject ? new PageObject(page) : page;
	}

	async closeAll(): Promise<void> {
		await Promise.all(this.contexts.map(context => context.close()));
		this.contexts.length = 0;
	}
}
