import { expect } from "expect-webdriverio";

describe('Android Elements Test', () => {
    it('Find Element by accessibility id', async() => {
        //find element by accessibility id from Android Inspector widget
        const appOption = await $('~App')

        //click on element
        await appOption.click();

        //assertion
        const actionBar = await $('~Action Bar')
        await expect(actionBar).toBeExisting();
        // await appOption.click();

        // const actionBarMechanics = await $$('~Action Bar Mechanics')
        // await expect(actionBarMechanics).toBeExisting();
    });

    it('Find elements by class name', async() => {
        //finding element by class from Android Inspector widget
        const className = await $('android.widget.TextView')

        //print the text of the element
        console.log(await className.getText());

        //expect that the text is correct (API Demos)
        await expect(className).toHaveText('API Demos');
    });

    it.only('Find elements by Xpath', async() => {
        //finding element by xpath from Android Inspector widget
        //xpath = //tagname[@attribute='value']
        await $('//android.widget.TextView[@text="Alert Dialogs"]').click();

        // find by resourceId
        await $('//android.widget.Button[@resource-id="io.appium.android.apis:id/select_button"]').click();

        //find by text
        await $('//android.widget.TextView[@text="Command two"]').click();

        //find by class - assertion
        const textAssertion = await $('//android.widget.TextView');
        await expect(textAssertion).toHaveText("You selected: 1 , Command two");
    });
});