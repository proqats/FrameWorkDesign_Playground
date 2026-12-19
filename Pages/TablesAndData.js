const { expect } = require('@playwright/test');
class tableHandling {
    constructor(page) {
        this.page = page
        this.smartTable = page.locator('nb-card', { hasText: 'Smart Table' })
        // Table headers
        this.TableHeaderRow = page.locator('ng2-st-thead-titles-row')
        this.TableHeaders = this.TableHeaderRow.locator('th')
        // filter row
        this.TableFilterRow = page.locator('.ng2-smart-filters')
        this.TableFilterRowAddButton = this.TableFilterRow.locator('.nb-plus')//Not working
        // new row creation
        this.InsertRow = page.locator('tr[ng2-st-thead-form-row]')
        this.InsertCreate = this.InsertRow.locator('.nb-checkmark')
        this.InsertCancel = page.locator('.nb-close')

        this.InsertID = this.InsertRow.getByPlaceholder('ID')
        this.InsertFirstName = this.InsertRow.getByPlaceholder('First Name')
        this.InsertLastName = this.InsertRow.getByPlaceholder('Last Name')
        this.InsertUsername = this.InsertRow.getByPlaceholder('Username')
        this.InsertEmail = this.InsertRow.getByPlaceholder('E-mail')
        this.InsertAge = this.InsertRow.getByPlaceholder('Age')
    }

    async addTableInfo() {
        const Headers = this.TableHeaders
        const count = await Headers.count()
        for (let i = 0; i < count; i++) {
            const HeaderTitles = await Headers.nth(i).innerText()
            console.log(HeaderTitles)
        }
    }
    async InserNewRow() {
        await this.TableFilterRowAddButton.click()
    }
    async InserNewRowDetails(user) {
        await this.InsertID.fill(user.id)
        await this.InsertFirstName.fill(user.FirstName)
        await this.InsertLastName.fill(user.LastName)
        await this.InsertUsername.fill(user.UserName)
        await this.InsertEmail.fill(user.Email)
        await this.InsertAge.fill(user.age)
    }
    async createRow() {
        await this.InsertCreate.click()
    }
    async CancelRow() {
        await this.InsertCancel.click()
    }
}
class EditTableRow {
    constructor(page) {
        this.page = page
        this.smartTable = page.locator('ngx-smart-table table')
        this.TableRows = this.smartTable.locator('tr')
        this.EditIcon = page.locator('.nb-edit')
        this.CheckMark = page.locator('.nb-checkmark')
        //this.TableAgeCell= this.TableRows.locator('td').within(page.getByPlaceholder('Age'))

    }
    //Find row using the First and last name
    GetUserRow(user) { //(user)
        return this.TableRows
            .filter({ hasText: user.FName })
            .filter({ hasText: user.LName })
    }
    //Read the entire row from that GetUserRow
    async ReadUserRow(user) { //(user)
        const userRow = await this.GetUserRow(user) //(user.FirstName,user.LstName)
        const userCells = userRow.locator('td')
        const userCellData = await userCells.allTextContents()
        console.log(userCellData)
        return userCellData;
    }
    //Edit only Age 
    async editUserAge(user) {//(user)
        const userRow = this.GetUserRow(user) //(user.FirstName,user.LstName))
        await expect(userRow).toHaveCount(1);

        await userRow.locator('.nb-edit').click()
        const editedRow = this.TableRows.filter({
        has: this.page.locator('input-editor')
    });
        //await this.TableAgeCell.fill(String(newAge))//(user.age)
        const AgeInputField = editedRow.getByPlaceholder('Age')
        //await expect(AgeInputField).toBeVisible();

        await AgeInputField.fill(user.newAge)
        await editedRow.locator('.nb-checkmark').click()
    }
}
module.exports = { tableHandling, EditTableRow };