import { expect, type Page } from "@playwright/test";

export class PlaywrightWrapper {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    public async sendText(locator: string, text: string): Promise<void> {
        await this.page.locator(locator).fill(text);
    }

    public async clickElement(locator: string): Promise<void> {
        await this.page.locator(locator).click();
    }

    public async selectByLabel(locator: string, label: string): Promise<void> {
        await this.page.locator(locator).selectOption({ label: label });
    }

    public async assertExactText(locator: string, expectedText: string): Promise<void> {
        await expect(this.page.locator(locator)).toHaveText(expectedText);
    }

    public async assertPlaceholderAttributeValue(locator: string, expectedAttributeValue: string): Promise<void> {
        await expect(this.page.locator(locator))
            .toHaveAttribute("placeholder", expectedAttributeValue);
    }
}