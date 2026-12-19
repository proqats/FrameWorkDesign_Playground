//npx playwright test tests/SmartTable.spec.js --project=chromium --headed
const { test, expect } = require('../fixtures/TableInsertData.fixture')
const { dashboardpage } = require('../Pages/DashBoard')

test('smart table insert table row', async ({page,table,tableData,EditTable,editData}) => {
    const dashboard = new dashboardpage(page)
    await dashboard.openDashboard()
    await dashboard.TableAndDataTabClick()
    await dashboard.SmartTableSubtabClick()

    await table.addTableInfo()
    await table.InserNewRow()
    await table.InserNewRowDetails(tableData)
    await table.createRow()

    await EditTable.GetUserRow(editData)
    await EditTable.editUserAge(editData)

})