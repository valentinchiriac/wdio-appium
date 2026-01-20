describe('Android Elements Test', () => {
    it('Find Element by accessibility id', async() => {
        //find element by accessibility is
        const appOption = await $('~App')

        //click on element
        await appOption.click();

        //assertion
    });
});