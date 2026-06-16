import {chromium, test} from '@playwright/test'

test.describe('District automate',()=>{
test('checking the district flow',async()=>{
    test.setTimeout(120000);
const browser=await chromium.launch({
headless:false,

})
const context=await browser.newContext();
const page=await context.newPage();
await page.goto("https://www.zomato.com/");
await page.waitForLoadState("load");
await page.keyboard.press('End');

await page.locator('a',{hasText:'District'}).nth(1).click();

const districtPage=await context.waitForEvent('page');
await districtPage.waitForURL("https://www.district.in/");
await districtPage.getByText('Events').first().click();
await districtPage.locator('span',{hasText:'Filters'}).first().click();
await districtPage.locator('label',{hasText:'Distance : Near to Far'}).click();
await districtPage.getByRole('button',{name:'Apply Filters'}).click();
await districtPage.close()
await page.waitForTimeout(2000);
await page.locator('a',{hasText:'District'}).nth(1).click();
await page.waitForTimeout(2000);
await districtPage.close()


})


test('print',async({browser})=>{

    const context=await browser.newContext();
    const page=await context.newPage();
await page.goto("https://www.district.in/events/");
await page.on('dialog',async(dialog) =>{
    
});


})



})