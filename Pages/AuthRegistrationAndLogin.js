const { expect } = require('@playwright/test')
class RegistrationAndLogin {
    constructor(page) {
        this.page = page
        this.FullName = page.getByPlaceholder('Full name')
        this.registratiionEmailAddress = page.locator('#input-email')//No same email locator
        this.registrationPassword = page.getByPlaceholder('Password',{exact:true})
        this.Repeatpassword = page.getByPlaceholder('Confirm Password')
        this.agreeTerms = page.locator('nb-checkbox .custom-checkbox')
        this.RegisterButton=page.getByRole('button', {name:'Register',exact:true})

        this.LoginEmail=page.getByPlaceholder('Email address')//No same email locator
        this.LoginPassword=page.getByPlaceholder('Password',{exact:true})
        this.loginButton=page.getByRole('button',{name:'Log In',exact:true})


    }

    async AuthRegistration(Name,Email,password){
        await this.FullName.fill(Name)
        await this.registratiionEmailAddress.fill(Email)
        await this.registrationPassword.fill(password)
        await this.Repeatpassword.fill(password)
        await this.agreeTerms.check()
        await this.RegisterButton.click()
    }
    async AuthLogin(Email,Password){
        await this.LoginEmail.fill(Email)
        await this.LoginPassword.fill(Password)
        await this.loginButton.click()
    }
}
module.exports={RegistrationAndLogin}
