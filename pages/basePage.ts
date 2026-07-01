import { Page } from "playwright";
import { TestInfo } from "playwright/test";

export class BasePage{

    constructor(public readonly page: Page){
    }
    
    static async attachScreenshotToReport(
     page: Page,
     screenshotName: string,
     testInfo: TestInfo
     ) {
         const screenshot = await page.screenshot();
         await testInfo.attach(screenshotName, {
          body: screenshot,
          contentType: "image/png",
    });
  }
  
    async attachScreenshotToReport(screenshotName : string, testInfo: TestInfo){
        BasePage.attachScreenshotToReport(this.page, screenshotName, testInfo);
        return this;
    }
}