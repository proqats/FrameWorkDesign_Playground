const {test:base, expect}=require('@playwright/test')
const {tableHandling,EditTableRow}=require('../Pages/TablesAndData')
const {testData}=require('../test-data/test-Data')

const test= base.extend({
    table:async({page},use)=>{
        const table=new tableHandling(page)
        await use(table)

    },
    tableData:async({},use)=>{
        await use(testData.newUser)
    },
    EditTable: async ({page},use)=>{
        const EditTable=new EditTableRow(page)
        await use(EditTable)
    },
    editData: async ({}, use) => {
        await use(testData.editUser);
    }

});module.exports = { test, expect };