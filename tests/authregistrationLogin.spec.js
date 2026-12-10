//const {test, expect}=require ('@playwright/test')
const {dashboardpage}=require ('../Pages/DashBoard')
const {test, expect}=require ('../fixtures/authLoginRegistrastion.fixture')

test('Authentication tab registration and login', async ({page, authPage, registrationData})=>{
    const dashboard=new dashboardpage(page)
    await dashboard.openDashboard()
    await dashboard.authTabClick()
    await dashboard.authRegistrationClick()
    await authPage.AuthRegistration(registrationData.fullName,
        registrationData.email,
        registrationData.password,
    )
})//npx playwright test tests/authregistrationLogin.spec.js --project=chromium --debug