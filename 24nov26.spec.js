const {test,expect,request} = require('@playwright/test');

test('practiceTest24nov26', async ({browser})=>
{
 //Code uodate for git
    const slowExpect = expect.configure({timeout:10_000});
    const context = await browser.newContext();
    const page = await context.newPage();
     await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.goto("https://rahulshettyacademy.com/AutomationPractice");
    await page.goBack();
    await page.goForward();
    await page.locator('input.radioButton').nth(1).click({timeout:1000});
    slowExpect (page.locator('input.radioButton').nth(1)).toBeChecked({timeout:10_000});
    await page.screenshot({path:'pss3.png'});
    const textt1 = page.getByPlaceholder("Type to Select Countries");
    await textt1.pressSequentially("I am a best QA");
    await page.locator('input#autocomplete').screenshot({path : 'pss4.png'});
    console.log(await textt1.inputValue());
    const dropeDown1 =  page.locator('#dropdown-class-example');
    await dropeDown1.selectOption("Option2");
    await page.locator("#checkBoxOption3").check();
    await page.getByPlaceholder("Enter Your Name").fill("my name is SRK");
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();
    await page.locator('#alertbtn').click();
     page.on('dialog',dialog=>dialog.accept());
      await page.locator('#mousehover').hover();
    const openTab = page.getByText("Open Tab");
    //locator('[href="https://www.qaclickacademy.com"]');
 
 
    //i am doing this changes, just for testing

    const [newPage] = await Promise.all(
        [
            context.waitForEvent('page'),
            openTab.click(),

        ]
    )

    const textNew = await newPage.locator('span.inline-block').textContent();
    console.log(textNew);
    slowExpect(textNew).toContain("Invalid SSL certificate");
    const spliText = textNew.split(" ")[1];
    console.log(spliText);

    const framePage = page.frameLocator('#courses-iframe');
    await framePage.locator('li a[href="lifetime-access"]:visible').click();
    await page.pause();

     


});