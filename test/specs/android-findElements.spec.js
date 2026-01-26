import { expect } from "expect-webdriverio";

describe("Android Elements Test", () => {
  it("Find Element by accessibility id", async () => {
    //find element by accessibility id from Android Inspector widget
    const appOption = await $("~App");

    //click on element
    await appOption.click();

    //assertion
    const actionBar = await $("~Action Bar");
    await expect(actionBar).toBeExisting();
    // await appOption.click();

    // const actionBarMechanics = await $$('~Action Bar Mechanics')
    // await expect(actionBarMechanics).toBeExisting();
  });

  it("Find elements by class name", async () => {
    //finding element by class from Android Inspector widget
    const className = await $("android.widget.TextView");

    //print the text of the element
    console.log(await className.getText());

    //expect that the text is correct (API Demos)
    await expect(className).toHaveText("API Demos");
  });

  it("Find elements by Xpath", async () => {
    //finding element by xpath from Android Inspector widget
    //xpath = //tagname[@attribute='value']
    await $('//android.widget.TextView[@text="Alert Dialogs"]').click();

    // find by resourceId
    await $(
      '//android.widget.Button[@resource-id="io.appium.android.apis:id/select_button"]',
    ).click();

    //find by text
    await $('//android.widget.TextView[@text="Command two"]').click();

    //find by class - assertion
    const textAssertion = await $("//android.widget.TextView");
    await expect(textAssertion).toHaveText("You selected: 1 , Command two");
  });

  it("Find elements by UI Automator", async () => {
    //find by text contains
    await $('android=new UiSelector().textContains("Alert")').click();
  });

  it("Finding multiple elements and compare the expected list of elements with the elements found", async () => {
    
    //create an array with all the expected elements in the list
    const expectedElementsList = [
      "API Demos",
      "Access'ibility",
      "Accessibility",
      "Animation",
      "App",
      "Content",
      "Graphics",
      "Media",
      "NFC",
      "OS",
      "Preference",
      "Text",
      "Views",
    ];
    
    //reate an empty array later filled with the found elements
    const actualElementsList = [];

    //find multiple elements
    const textList = await $$('android.widget.TextView');

    //loop through the elements using a "for loop"
    for (const element of textList){
        actualElementsList.push(await element.getText());
    }

    //assert the list of elements is equal to the expected list
    await expect(actualElementsList).toEqual(expectedElementsList);
  });

  it('Working with the text field', async() => {
    //access the screen
    await $('~Views').click();
    await $('~Auto Complete').click();
    await $('~1. Screen Top').click();
    
    //enter text country name
    const countryTextField = await $('//*[@resource-id="io.appium.android.apis:id/edit"]');
    await countryTextField.addValue('Romania');

    //verify country name
    await expect(countryTextField).toHaveText('Romania');

  });
});
