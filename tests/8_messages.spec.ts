import { test, expect } from "@playwright/test";
import { JsonUtils } from "../utils/json-utils.js";
import { LoginPage } from "../pages/login-page.js";


test.describe("tests all login details", () => {


    test("verify send message to patient", async ({ page }) => {

        await page.goto("https://demo.openemr.io/b/openemr/");

        const loginPage = new LoginPage(page);
        await loginPage.enterUsername("admin");
        await loginPage.enterPassword("pass");
        await loginPage.selectLanguageByLabel("English (Indian)");
        await loginPage.clickOnLogin();

        expect(page).toHaveURL(/OpenEMR/);


    })
});