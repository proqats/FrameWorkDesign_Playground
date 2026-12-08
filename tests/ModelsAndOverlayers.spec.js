const { test, expect } = require('@playwright/test')
const { OpenDialogWithComponent, OpenDialogWithTemplate } = require('../Pages/Dialogs')
const { dashboardpage } = require('../Pages/DashBoard')

test('dialogs handling', async ({ page }) => {
    const dashboard = new dashboardpage(page)
    await dashboard.openDashboard()
    await dashboard.ModalAndOverlaysMainMenu()
    await dashboard.DialogMenu()
    const alert1 = new OpenDialogWithComponent(page)
    await alert1.openDialog1()
    const alert2 = new OpenDialogWithTemplate(page);
    await alert2.openDialog2()

})