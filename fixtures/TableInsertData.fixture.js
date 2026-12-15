const {test:base, expect}=require('@playwright/test')
const {tableHandling}=require('../Pages/TablesAndData')
const {testData}=require('../test-data/test-Data')

const test= base.extend({
    table:async({page},use)=>{
        const table=new tableHandling(page)
        await use(table)

    },
    tableData:async({},use)=>{
        await use(testData.newUser)
    }

});module.exports = { test, expect };