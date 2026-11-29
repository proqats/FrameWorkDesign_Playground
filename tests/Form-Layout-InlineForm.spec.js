require('dotenv').config();

const { test, expect } = require('@playwright/test')
const { dashboardpage } = require('../Pages/DashBoard')
const { FormsPage, UseTheGrid, BasicForm } = require('../Pages/Form')

test('Form-layout-inline-Form', async ({ page }) => {
    const dashBoard = new dashboardpage(page)
    await dashBoard.openDashboard()
    await dashBoard.FormsMainTab()
    await dashBoard.FormLayoutPage()
    
    const InlineForm = new FormsPage(page)
    await InlineForm.FillInlineForm(process.env.INLINE_FORM_NAME,
        process.env.INLINE_FORM_EMAIL)
    const usethegrid = new UseTheGrid(page)
    await usethegrid.UTGForm(process.env.INLINE_FORM_EMAIL,
        process.env.UTGPASSWORD)
    const basicform = new BasicForm(page)
    await basicform.Basic_Form(process.env.INLINE_FORM_NAME,
        process.env.INLINE_FORM_EMAIL)
})