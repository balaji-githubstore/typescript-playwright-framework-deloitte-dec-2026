import type { Page } from "@playwright/test";
import { PlaywrightWrapper } from "../base/playwright-keywords.js";

// contains  methods to handle common elements like menu, profile section.
export class MainPage extends PlaywrightWrapper {

    constructor(page: Page) {
        super(page);
    }

}