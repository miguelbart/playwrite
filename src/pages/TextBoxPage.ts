import { Page,expect } from "@playwright/test";
import { send } from "process";
export default class TextBoxPage{
    constructor( private page:Page){}

    private Elements = {
        selectionOptionTextBoxBtn:"//button[text()='Text Box']",
        nameInput:"//*[@id='nameText']",
        emailInput:"//*[@id='emailText']",
        sendBtn:"//*[@id='textbox']//button[text()='Enviar']",
        validateLbl:"//*[@id ='textBoxMessage']",

    }

    async navigate(){
        await this.page.goto(process.env.BASEURL!,{timeout:6000});
    }

    async selectOptionTextBox(){
        await this.page.click(this.Elements.selectionOptionTextBoxBtn);
    }

    async fillField(fieldName: string, text: string){
        if(fieldName === "nombre"){
            await this.page.fill(this.Elements.nameInput, text);
        }else if(fieldName === "email"){
            await this.page.fill(this.Elements.emailInput, text);
        }
    }

    async fillEmailField(){
        await this.page.fill(this.Elements.emailInput,"miguel.barragan@sitegroup.com.co");
    }

     async clickSendBtn(){
        await this.page.click(this.Elements.sendBtn);
    }

    async validateForm(msgValidate: string){
        await expect(this.page.locator(this.Elements.validateLbl)).toHaveText(msgValidate);
    }
}