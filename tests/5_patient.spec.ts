import { test, expect } from "@playwright/test";
import { JsonUtils } from "../utils/json-utils.js";
import { LoginPage } from "../pages/login-page.js";


test.describe("tests all login details", () => {


    test("verify add valid patient", async ({ page }) => {

        await page.goto("https://demo.openemr.io/b/openemr/");

        const loginPage = new LoginPage(page);
        await loginPage.enterUsername("admin");
        await loginPage.enterPassword("pass");
        await loginPage.selectLanguageByLabel("English (Indian)");
        await loginPage.clickOnLogin();

        await page.locator("xpath=//div[text()='Patient']").click();

//  6. Click on Patient  
// Click New Search
// 7. Add the first name, last name
// 8. Update DOB as today's date
// 9. Update the gender
// 10. . Click on the create new patient button above the form
// 11. . Click on confirm create new patient button.
// 12. . Print the text from alert box 
// 13. . Handle alert
// 14. Close the Happy Birthday popup
// 15. Get the added patient name (firstname lastname) and assert it


    })
});