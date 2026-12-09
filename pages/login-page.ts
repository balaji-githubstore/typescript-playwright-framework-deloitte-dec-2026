import { expect, type Page } from "@playwright/test";
import { PlaywrightWrapper } from "../base/playwright-keywords.js";


const USERNAME_LOCATOR = "xpath=//input[@name='authUser']";
const PASSWORD_LOCATOR = "xpath=//input[@id='clearPass']";
const LANGUAGE_LOCATOR = "xpath=//select[@name='languageChoice']";
const LOGIN_LOCATOR = "xpath=//button[text()='Login']";
const ERROR_LOCATOR = "xpath=//p[contains(text(),'Invalid')]";


export class LoginPage extends PlaywrightWrapper {

    constructor(page: Page) {
        super(page);
    }

    public async enterUsername(username: string): Promise<void> {
        // await this.page.locator(USERNAME_LOCATOR).fill(username);
        await super.sendText(USERNAME_LOCATOR,username);
    }

    public async enterPassword(password: string): Promise<void> {
        // await this.page.locator(PASSWORD_LOCATOR).fill(password);
        await super.sendText(PASSWORD_LOCATOR,password);
    }

    //selectLanguageByLabel()
    public async selectLanguageByLabel(languageLabel: string): Promise<void> {
        // await this.page.locator(LANGUAGE_LOCATOR).selectOption({ label: languageLabel });
        await super.selectByLabel(LANGUAGE_LOCATOR,languageLabel);
    }

    public async clickOnLogin(): Promise<void> {
        // await this.page.locator(LOGIN_LOCATOR).click();
        await super.clickElement(LOGIN_LOCATOR);
    }

    public async verifyInvalidLoginError(expectedError: string): Promise<void> {
        // await expect(this.page.locator(ERROR_LOCATOR)).toHaveText(expectedError);
        await super.assertExactText(ERROR_LOCATOR,expectedError);
    }

    public async verifyUsernamePlaceholder(expectedPlaceholderValue: string): Promise<void> {
        // await expect(this.page.locator(USERNAME_LOCATOR))
        //     .toHaveAttribute("placeholder", expectedPlaceholderValue);
        await super.assertPlaceholderAttributeValue(USERNAME_LOCATOR,expectedPlaceholderValue);
    }

    //verifyLoginHeader()
    // verifyLoginTitle()
    // verifyUsernamePlaceholder()

}