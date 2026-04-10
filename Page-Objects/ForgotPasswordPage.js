//import { Locator, Page } from '@playwright/test'
import { expect, Locator,page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { HomePage } from './HomePage';
export class ForgetPasswordPage {
   page= page
//    signInButton= Locator
//    forgotYourPassword= Locator
   checkForgotPasswordPage= Locator
   inputEmail = Locator
   sendPasswordButton = Locator
   verifyPasswordTextSent = Locator
     
  constructor(page= page) {
    this.page = page
    // this.signInButton = page.locator('#signin_button')
    // this.forgotYourPassword = page.getByRole('link',{name:"Forgot your password ?"})
    this.checkForgotPasswordPage = page.locator(".page-header h3")
    this.inputEmail = page.getByRole('name',{name:'email'})
    this.sendPasswordButton = page.getByRole('button',{name:'Send Password'})
    this.verifyPasswordTextSent = page.locator(".offset3 div")
    

  }

  async visit() {
    await this.page.goto(process.env.URL_ZeroBank)
  }

  async clickOnSignIn() {
    await HomePage.clickOnSignIn()
  }
  
  async cliclOnForgotPasscode(){
    await LoginPage.clickonForgetPasswordLink()

  }

  async assertionOfForgotPasswrodPage(){
    await expect(this.page.checkForgotPasswordPage).toHaveText("Forgotten Password")
  }
  
  async enterEmail(emailid = string){
    await this.inputEmail.fill(emailid)
  }

  async clickOnSendPassword(){
    await this.sendPasswordButton.click()
  }

  async verifyPasswordSent(){
    await expect(page.verifyPasswordSent).toContainText("Your password will be sent to the following email:")

  }

  

}
