import {test, expect} from "../../../fixtures/authenticatedApi.fixture";

test("Should authenticate successfully with valid API credentials", async({apiToken})=> {
  
  expect(apiToken).toBeTruthy();

  console.log("OpenCart API authentication successful");
});