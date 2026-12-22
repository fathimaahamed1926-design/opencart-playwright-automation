import { test as base } from '@playwright/test';
import { HomePage } from '../pages/customer/home/HomePage';
import { LogoutPage } from '../pages/customer/logout/LogoutPage';
import { LoginPage } from '../pages/customer/login/LoginPage';
import { ProductPage } from '../pages/customer/product/ProductPage';
import { ShoppingCartPage } from '../pages/customer/cart/ShoppingCartPage';
import { CheckoutPage } from '../pages/customer/cart/CheckoutPage';
import { MyAccountPage } from '../pages/customer/myAccount/MyAccountPage';
import { RegisterPage } from '../pages/customer/register/RegisterPage';
import { WishlistPage } from '../pages/customer/myAccount/WishListPage';
import { AddressBookPage } from '../pages/customer/myAccount/AddressBookPage';
import { PurchaseFlow } from '../flows/PurchaseFlow';

type customerFixtures = {
  homePage: HomePage;
  logoutPage: LogoutPage;
  loginPage: LoginPage;
  productPage: ProductPage;
  shoppingCartPage: ShoppingCartPage;
  checkoutPage: CheckoutPage;
  myAccountPage: MyAccountPage;
  registerPage: RegisterPage;
  wishListPage: WishlistPage;
  addressBookPage: AddressBookPage;
  purchaseFlow: PurchaseFlow;
}

export const test = base.extend<customerFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage:async({page},use) => {   //will be used for login specific tests where storage state authentication cannot be used 
    await use(new LoginPage(page));
  },
  logoutPage: async ({ page }, use) => {
    await use(new LogoutPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  shoppingCartPage: async ({ page }, use) => {
    await use(new ShoppingCartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  myAccountPage: async ({ page }, use) => {
    await use(new MyAccountPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  wishListPage: async ({ page }, use) => {
    await use(new WishlistPage(page));
  },
  addressBookPage: async ({ page }, use) => {
    await use(new AddressBookPage(page));
  },
  purchaseFlow: async ({ homePage, productPage, shoppingCartPage, checkoutPage }, use) => {
    await use(new PurchaseFlow(homePage, productPage, shoppingCartPage, checkoutPage));
  }
})
export { expect } from "@playwright/test";

