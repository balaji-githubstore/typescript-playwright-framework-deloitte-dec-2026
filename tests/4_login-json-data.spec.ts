// data driven using json file 
import { test, expect } from "@playwright/test";
import { JsonUtils } from "../utils/json-utils.js";


test.describe("tests all login details", () => {

    const validLoginData=JsonUtils.getJsonValue("validLoginData");
    for (const { username, password, languageLabel, expectedValue } of validLoginData) {
        test(`verify valid login for ${username}`, async ({ page }) => {

            await page.goto("https://demo.openemr.io/b/openemr/");
            await page.locator("xpath=//input[@id='authUser']").fill(username);
            await page.locator("xpath=//input[@id='clearPass']").fill(password);
            await page.locator("xpath=//select[@name='languageChoice']").selectOption({ label: languageLabel })
            await page.locator("xpath=//button[text()='Login']").click();

            // assert the calendar header 
            await expect(page.locator("xpath=//span[text()='Calendar']")).toHaveText(expectedValue);
        });
    };

    const invalidLoginData=JsonUtils.getJsonValue("invalidLoginData");
    for (const { username, password, languageLabel, expectedValue } of invalidLoginData) {
        test(`verify invalid login for ${username}`, async ({ page }) => {

            await page.goto("https://demo.openemr.io/b/openemr/");
            await page.locator("xpath=//input[@id='authUser']").fill(username);
            await page.locator("xpath=//input[@id='clearPass']").fill(password);
            await page.locator("xpath=//select[@name='languageChoice']").selectOption({ label: languageLabel })
            await page.locator("xpath=//button[text()='Login']").click();

            // assert the error - Invalid username or password
            await expect(page.locator("xpath=//p[contains(text(),'Invalid')]")).toHaveText(expectedValue);
        });
    };
});