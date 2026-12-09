// data driven using json file.
import { test, expect } from "@playwright/test";
import { ExcelUtils } from "../utils/excel-utils.js";
import { LoginPage } from "../pages/login-page.js";
import { CalendarPage } from "../pages/calendar-page.js";


test.describe("tests all login details using excel", () => {

    const validLoginData = ExcelUtils.getSheetDataIntoList("validLoginData");
    for (const { username, password, languageLabel, expectedValue } of validLoginData) {
        test(`verify valid login for ${username}`, async ({ page }) => {
            await page.goto("https://demo.openemr.io/b/openemr/");

            const loginPage = new LoginPage(page);
            await loginPage.enterUsername(username);
            await loginPage.enterPassword(password);
            await loginPage.selectLanguageByLabel(languageLabel);
            await loginPage.clickOnLogin();

            const calendarPage = new CalendarPage(page);
            await calendarPage.verifyCalendarHeader(expectedValue);
        });
    };

    const invalidLoginData = ExcelUtils.getSheetDataIntoList("invalidLoginData");
    for (const { username, password, languageLabel, expectedValue } of invalidLoginData) {
        test(`verify invalid login for ${username}`, async ({ page }) => {

            await page.goto("https://demo.openemr.io/b/openemr/");

            const loginPage = new LoginPage(page);
            await loginPage.enterUsername(username);
            await loginPage.enterPassword(password);
            await loginPage.selectLanguageByLabel(languageLabel);
            await loginPage.clickOnLogin();
            await loginPage.verifyInvalidLoginError(expectedValue);
        });
    };
});