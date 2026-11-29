const { expect } = require('@playwright/test');
class FormsPage {
    constructor(page) {
        this.page = page
        this.Inlineform = page.locator('nb-card').filter({ hasText: 'Inline form' })
        //this.FormsTab=page.getByText('Forms',{exact:true})
        // this.FormLayouts=page.getByText('Form Layouts',{exact:true})
        this.InlineFormName = page.getByRole('textbox', { name: /Jane Doe/i })
        this.InlineFormEmail = page.locator('nb-card form.form-inline [placeholder="Email"]')
        this.InlineFormCheckBox = page.locator("form[class='form-inline ng-untouched ng-pristine ng-valid'] span[class='custom-checkbox']")
        this.InlineFormSubmit = this.Inlineform.getByRole('button', { name: 'Submit' })
    }//form[class='form-inline ng-untouched ng-pristine ng-valid ng-submitted'] button[type='submit']
    


    async FillInlineForm(name, email) {
        await this.InlineFormName.fill(name)
        await this.InlineFormEmail.fill(email)
        await this.InlineFormCheckBox.check()
        await expect(this.InlineFormSubmit).toBeEnabled()

    }
}
class UseTheGrid {
    constructor(page) {
        this.page = page
        this.utg = page.locator('nb-card').filter({ hasText: 'Using the Grid' })
        this.UTGEmail = this.utg.locator('#inputEmail1')
        this.UTGPassword = this.utg.locator('#inputPassword2')
        this.UTGRadioButton = this.utg.getByText('Option 2')
        this.UTGSign_in = this.utg.getByRole('button', { name: 'Sign in' })
    }

    async UTGForm(email, password) {
        await this.UTGEmail.fill(email)
        await this.UTGPassword.fill(password)
        await this.UTGRadioButton.click()
        await expect(this.UTGSign_in).toBeEnabled()
    }
}

class BasicForm {
    constructor(page) {
        this.page = page
        this.BForm = page.locator('nb-card').filter({ hasText: 'Basic form' })
        this.BFormEmail = this.BForm.locator('#exampleInputEmail1')
        this.BFormPassword = this.BForm.locator('#exampleInputPassword1')
        this.BFormCheckBox = this.BForm.getByText('Check me out')
        this.BFormSubmit = this.BForm.getByRole('button', { name: 'Submit' })
    }

    async Basic_Form(email, password) {
        await this.BFormEmail.fill(email)
        await this.BFormPassword.fill(password)
        await this.BFormCheckBox.check()
        await expect(this.BFormSubmit).toBeEnabled()
    }
}




module.exports = { FormsPage, UseTheGrid, BasicForm };