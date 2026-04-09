const { Builder, By, until } = require('selenium-webdriver');

async function debugElementInteraction() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        // Assume a test page is available at this URL with a form and a 'Submit' button
        // The button might appear after some delay or be nested within other elements.
        await driver.get('http://www.example.com/form-with-submit');

        //Locate Submit button by using Xpath
        let submitBtnLocator = By.xpath("//button[normalize-space()='Submit']");

        // Explicit wait
        await driver.wait(until.elementLocated(submitBtnLocator),10000)

        //find element
        let submitButton = await driver.findElement(submitBtnLocator)

        // Wait until presence of element located
        await driver.wait(until.elementIsVisible(submitButton), 10000);

        // Wait until button is clickable
        await driver.wait(until.elementIsEnabled(submitButton), 10000);        

        //click
        await submitButton.click();

        console.log('Attempted to click button.');
        // In a real scenario, an assertion would follow here.
    } finally {
        await driver.quit();
    }
}

debugElementInteraction();