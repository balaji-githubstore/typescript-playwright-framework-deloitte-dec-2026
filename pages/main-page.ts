import type { Page } from "@playwright/test";

// contains  methods to handle common elements like menu, profile section.
export class MainPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

}