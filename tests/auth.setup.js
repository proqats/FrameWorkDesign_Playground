const { test: setup, expect } = require('@playwright/test')
const path = require('path')
const { dashboardpage } = require('../Pages/DashBoard')

const authFile = path.join(__dirname, '../playwright/.auth/user.json')

setup('session authontication storage', async ({ page }) => {
    const Dashboard = new dashboardpage(page)
    await Dashboard.openDashboard()
    await Dashboard.authTabClick()
    await Dashboard.authLogintabClick()
    await page.getByPlaceholder('Email address').fill('pangabros1@gmail.com')
    await page.getByPlaceholder('Password').fill('pangabros@1234')
    await page.getByRole('button', { name: ' Log In ' }).click()
    await expect(page.url()).toContain('/iot-dashboard')
    await page.context().storageState({ path: authFile })

})