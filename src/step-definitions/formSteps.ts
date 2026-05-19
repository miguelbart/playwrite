import {Given,When,Then} from "@cucumber/cucumber";
import FormPage from "../pages/FormPage";

Given('that the user get into the main page', async function () {
    this.formPage = new FormPage(this.page);
    await this.formPage.navigate();
});

When('Select the Practice Form option', async function () {
   await this.formPage.selectOptionPracticeForm(); 
});

When('I fill the field {string} with the following text {string}', async function (fieldName: string, text: string) {
   await this.formPage.fillField(fieldName, text); 
});

When('I select the Gender with the following option {string}', async function (genderOption: string) {
   await this.formPage.selectGender(genderOption); 
});

When('I fill the field "Date of Birth" with the following date {string}', async function (date: string) {
   await this.formPage.fillDOBfield(date); 
});

When('I select the State with the following option {string}', async function (stateOption: string) {
   await this.formPage.selectState(stateOption); 
});

When ('I select the Hobbies with the following option {string}', async function (hobbiesOption: string) {
    await this.formPage.selectOptionHobbies(hobbiesOption);
});

When('I click the Submit button', async function () {
   await this.formPage.clickSendBtn(); 
});

Then('The form should be validated with the following message {string}', async function (msgValidate:string) {
    await this.formPage.validateForm(msgValidate);
});