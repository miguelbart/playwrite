import { Page,expect } from "@playwright/test";
import { send } from "process";
export default class TextBoxPage{
    constructor( private page:Page){}

    private Elements = {
        selectionOptionPracticeFormBtn:"//button[text()='Practice Form']",
        fisrtNameInput:"//*[@id='firstName']",
        lastNameInput:"//*[@id='lastName']",
        emailInput:"//*[@id='email']",
        mobileInput:"//*[@id='mobile']",
        genderInput:"//*[@id='gender']",
        dobInput:"(//input[@type='date'])[1]",
        stateInput:"//*[text()='State']/following-sibling::select",
        subjectInput:"//*[text()='Subject']/following-sibling::input",
        selectOptionHobbiesCbox:"//label[text()='Hobbies']/following-sibling::input[@type='checkbox']",
        sendBtn:"//button[text()='Submit']",
        addressInput:"//label[text()='Address']/following-sibling::textarea",
        validateLbl:"//*[@id ='formResult']",

    }

    async navigate(){
        await this.page.goto(process.env.BASEURL!,{timeout:6000});
    }

    async selectOptionPracticeForm(){
        await this.page.click(this.Elements.selectionOptionPracticeFormBtn);
    }

    async fillField(fieldName: string, text: string){
        switch(fieldName){
            case "First Name":
                await this.page.fill(this.Elements.fisrtNameInput, text);
                break;
            case "Last Name":
                await this.page.fill(this.Elements.lastNameInput, text);
                break;
            case "Email":
                await this.page.fill(this.Elements.emailInput, text);
                break;
            case "Mobile":
                await this.page.fill(this.Elements.mobileInput, text);
                break;
            case "Subject":
                await this.page.fill(this.Elements.subjectInput, text);
                break;
            case "Address":
                await this.page.fill(this.Elements.addressInput, text);
                break;
        }
    }

    async selectGender(){
        await this.page.selectOption(this.Elements.genderInput,"Male");
    }

    async fillDOBfield(){
        await this.page.type(this.Elements.dobInput,"10061990");
    }

    async selectState(){
        await this.page.selectOption(this.Elements.stateInput,"Arequipa");
    }

    async selectOptionHobbies(option: string) {
        let cbo= this.page.locator(this.Elements.selectOptionHobbiesCbox);
        for(let i=0; i< await cbo.count(); i++){
            if(await cbo.nth(i).evaluate((el => el.nextSibling?.textContent?.trim())) === option)
                {
                    return await cbo.nth(i).click();
            }
        }
    }

     async clickSendBtn(){
        await this.page.click(this.Elements.sendBtn);
    }

    async validateForm(msgValidate: string){
        await expect(this.page.locator(this.Elements.validateLbl)).toHaveText(msgValidate);
    }
}