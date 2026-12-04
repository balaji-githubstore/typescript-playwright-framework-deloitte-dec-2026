import { test, expect } from "@playwright/test";


test("verify title", async ({ page }) => {

    await page.goto("https://demo.openemr.io/b/openemr/");

    //expected title - OpenEMR Login
    await expect(page).toHaveTitle("OpenEMR Login");
});

test("verify header", async ({ page }) => {

    await page.goto("https://demo.openemr.io/b/openemr/");

    //assert the header text - The most popular open-source Electronic Health Record and Medical Practice Management solution.
});