import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "../../BasePage";
import { HeaderComponent } from "../../../components/customer/HeaderComponent";
import { AccountMenuComponent } from "../../../components/customer/AccountMenuComponent";

export class LogoutPage extends BasePage {
    private readonly btnContinue: Locator;
    readonly header: HeaderComponent;
    readonly accountMenu: AccountMenuComponent;

    constructor(page: Page) {
        super(page);
        this.header= new HeaderComponent(page);
        this.accountMenu = new AccountMenuComponent(page);
        this.btnContinue = page.locator('.btn.btn-primary');
    }

    async clickContinue(): Promise<void> {
        await this.btnContinue.click();
        //use this inside test==> await expect((this.page)).toHaveURL(/.*route=common\/home/); 
    }

    private async verifyLogoutAndContinue(): Promise<void> {
        await this.verifyPageTitle("Account Logout");
        await expect(this.btnContinue).toBeVisible();
        await this.clickContinue();
    }

    async logoutViaHeader(): Promise<void> {
        await this.header.clickLogout();
        await this.verifyLogoutAndContinue();
    }

    async logoutViaAccountMenu(): Promise<void> {
        await this.accountMenu.openLogout();
        await this.verifyLogoutAndContinue();
    }


} 