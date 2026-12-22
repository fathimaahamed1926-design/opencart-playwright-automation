import { APIRequestContext, expect } from "@playwright/test";
import { Env } from "../environment";

export interface  ApiLoginResponse {
  success?:string,
  api_token?: string;
}
export class OpenCartApiAuth {
  static async login(request:APIRequestContext) : Promise<string> {
    // Validate API credentials before sending the request
    Env.validateApiCredentials();

    //send API request
    const response = await request.post("index.php?route=api/login",
      {
        form: {
          username:Env.OPENCART_API_USERNAME,
          key:Env.OPENCART_API_KEY
        }
      }
    )

    expect(response.status(), "OpenCart API login should return HTTP 200").toBe(200);

    const body = await response.json() as ApiLoginResponse;

    if(!body.api_token){
      throw new Error(`API authentication failed: ${JSON.stringify(body)}`);
    }

    return body.api_token;
  }
}
