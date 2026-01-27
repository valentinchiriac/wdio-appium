describe('Android Native Feature Tests', () => {
    it.only('Access and Activity directly', async () => {
        await driver.startActivity("io.appium.android.apis","io.appium.android.apis.app.AlertDialogSamples");

        //pause
        await driver.pause(3000);

        //assertion
        await expect($('//*[@text="App/Alert Dialogs"]')).toExist();
    });

    it.skip('Work with dialog boxes', async() => {

        //click on the first dialog box
        await $('//*[resource-id="io.appium.android.apis:id/two_buttons"]').click();

        //accept alert
        await driver.acceptAlert();

        //assertion
        
    });
});