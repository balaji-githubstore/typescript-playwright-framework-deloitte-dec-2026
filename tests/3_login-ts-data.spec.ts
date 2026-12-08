// data driven using typescript file 
import { test, expect } from "@playwright/test";
import { validLoginData, invalidLoginData } from "../utils/data-source.js";
import { LoginPage } from "./../pages/login-page.js"

test.describe("tests all login details", () => {

    for (const { username, password, languageLabel, expectedValue } of validLoginData) {
        test(`verify valid login for ${username}`, async ({ page }) => {

            await page.goto("https://demo.openemr.io/b/openemr/");

            const loginPage=new LoginPage(page);
            await loginPage.enterUsername(username);
            await loginPage.enterPassword(password);

            await page.locator("xpath=//select[@name='languageChoice']").selectOption({ label: languageLabel })
            await page.locator("xpath=//button[text()='Login']").click();

            // assert the calendar header 
            await expect(page.locator("xpath=//span[text()='Calendar']")).toHaveText(expectedValue);
        });
    };

    for (const { username, password, languageLabel, expectedValue } of invalidLoginData) {
        test(`verify invalid login for ${username}`, async ({ page }) => {

            await page.goto("https://demo.openemr.io/b/openemr/");
            
            const loginPage=new LoginPage(page);
            await loginPage.enterUsername(username);
            await loginPage.enterPassword(password);
            await page.locator("xpath=//select[@name='languageChoice']").selectOption({ label: languageLabel })
            await page.locator("xpath=//button[text()='Login']").click();

            // assert the error - Invalid username or password
            await expect(page.locator("xpath=//p[contains(text(),'Invalid')]")).toHaveText(expectedValue);
        });
    };
});