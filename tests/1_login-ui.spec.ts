import { test, expect } from "@playwright/test";

test.describe("tests all login UI scenario", () => {

    // run only @smoke --> npx playwright test --grep "@smoke" 
    
    test("verify title", { tag: "@smoke" }, async ({ page }) => {
        await page.goto("");
        //expected title - OpenEMR Login
        await expect(page).toHaveTitle("OpenEMR Login1");
    });

    test("verify header",{tag: "@smoke"}, async ({ page }) => {

        await page.goto("");

        //assert the header text - The most popular open-source Electronic Health Record and Medical Practice Management solution.
        await expect(page.locator("xpath=//p[contains(text(),'most popular')]"))
            .toHaveText("The most popular open-source Electronic Health Record and Medical Practice Management solution.");

    });

    test("verify placeholders", async ({ page }) => {

        await page.goto("https://demo.openemr.io/b/openemr/");

        await expect(page.locator("xpath=//input[@id='authUser']"))
            .toHaveAttribute("placeholder", "Username");

        await expect(page.locator("xpath=//input[@id='clearPass']"))
            .toHaveAttribute("placeholder", "Password");


    });

});

