import {Given,When,Then} from "@cucumber/cucumber";
import TextBoxPage from "../pages/TextBoxPage";

Given('that the user get in to the main page', async function () {
    this.textBoxPage = new TextBoxPage(this.page);
    await this.textBoxPage.navigate();
});

When('Select the Text box option', async function () {
   await this.textBoxPage.selectOptionTextBox(); 
});

When('I fill the field {string} with the text {string}', async function (fieldName: string, text: string) {
   await this.textBoxPage.fillField(fieldName, text); 
});

When('I click the Enviar button', async function () {
   await this.textBoxPage.clickSendBtn(); 
});

Then('The form should be validated with the message {string}', async function (msgValidate:string) {
    await this.textBoxPage.validateForm(msgValidate);
});