// data driven using csv file.
import { test } from "@playwright/test";
import { LoginPage } from "../pages/login-page.js";
import { CalendarPage } from "../pages/calendar-page.js";
import CsvUtils from "../utils/csv-utils.js";
import { validLoginData } from "../utils/csv-utils.js";

// load data from test-data/valid_login_data.csv
const validLoginData1 = await CsvUtils.getCsvData("test-data/valid_login_data.csv");

test.describe("tests all login details using csv", () => {

    // record loaded from csv using variable in the CSVUtils file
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
    }

    // record loaded from csv using variable in the CSVUtils class
    for (const { username, password, languageLabel, expectedValue } of validLoginData1) {
        test(`verify valid login2 for ${username}`, async ({ page }) => {
            await page.goto("https://demo.openemr.io/b/openemr/");

            const loginPage = new LoginPage(page);
            await loginPage.enterUsername(username);
            await loginPage.enterPassword(password);
            await loginPage.selectLanguageByLabel(languageLabel);
            await loginPage.clickOnLogin();

            const calendarPage = new CalendarPage(page);
            await calendarPage.verifyCalendarHeader(expectedValue);

            
        });
    }
});