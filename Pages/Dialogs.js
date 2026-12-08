const { expect } = require('@playwright/test');

class OpenDialogWithComponent {

    constructor(page) {
        this.page = page
        this.Dialog1 = page.getByRole('button', { name: 'Open Dialog with component' })
        this.Dialog1Title=page.getByText('This is a title passed to the dialog component')
        this.Dialog1Message=page.getByText('Lorem ipsum dolor sit amet')
        this.Dialog1DismissButton=page.getByRole('button',{name:'Dismiss Dialog'})
    }

    async openDialog1() {
        // 
        //const dialogPromise = this.page.waitForEvent('dialog')
        await this.Dialog1.click()
        await expect(this.Dialog1Title).toBeVisible()
        await expect(this.Dialog1Message).toBeVisible()
        await this.Dialog1DismissButton.click()

    }

}
class OpenDialogWithTemplate {
    constructor(page) {
        this.page = page
        this.Dialog2 = page.getByRole('button', { name: 'Open Dialog with template' })
        this.dialogTitle=page.getByText('Friendly reminder')
        this.dialogMessage=page.getByText('this is some additional data passed to dialog')
        this.dialogAknowledgeButton=page.getByRole('button',{name:'OK'})
    }
    async openDialog2() {
        await this.Dialog2.click()
        await expect(this.dialogTitle).toBeVisible()
        await expect(this.dialogMessage).toBeVisible()
        await this.dialogAknowledgeButton.click()
    }
}
module.exports = { OpenDialogWithComponent, OpenDialogWithTemplate }