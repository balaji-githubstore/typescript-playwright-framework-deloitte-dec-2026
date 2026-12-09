import { expect, type Page } from "@playwright/test";
import { PlaywrightWrapper } from "../base/playwright-keywords.js";

const CALENDAR_HEADER_LOCATOR = "xpath=//span[text()='Calendar']";

export class CalendarPage extends PlaywrightWrapper {

    constructor(page: Page) {
        super(page);
    }

    public async verifyCalendarHeader(expectedHeader: string): Promise<void> {
        // await expect(this.page.locator(CALENDAR_HEADER_LOCATOR)).toHaveText(expectedHeader);
        await super.assertExactText(CALENDAR_HEADER_LOCATOR,expectedHeader);
    }
}