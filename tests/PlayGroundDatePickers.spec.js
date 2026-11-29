const { test, expect } = require('@playwright/test')
const { CommanDatePicker } = require('../Pages/Datepickers')
const {dashboardpage}=require('../Pages/DashBoard')

test('date pickers handling', async ({ page }) => {
    const dashboard=new dashboardpage(page)
    await dashboard.openDashboard()
    await dashboard.FormsMainTab()
    await dashboard.DatePickerSubTab()

    const dateselect = new CommanDatePicker(page)
    await dateselect.speceficDateSelection('October 21, 2026')
})