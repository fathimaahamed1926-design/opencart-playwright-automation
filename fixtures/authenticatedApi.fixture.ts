import {test as base} from "@playwright/test";
import { OpenCartApiAuth } from "../utils/authentication/OpenCartApiAuth";

type AuthenticatedApiFixtures = {
  apiToken: string;
}

export const test = base.extend<AuthenticatedApiFixtures>({
  apiToken: async({request}, use)=> {
    const token = await OpenCartApiAuth.login(request);
    await use(token);
  }
});

export {expect} from "@playwright/test";