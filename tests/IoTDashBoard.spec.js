const { test, expect } = require('@playwright/test')
const { dashboardpage, TemperatureWidgetPage, HumidityWidgetPage } = require('../Pages/DashBoard')
//const { TemperatureHumidity } = require('../Pages/TemperatureWidgetPage');


test('DashBoard', async ({ page }) => {
    const dashboard = new dashboardpage(page)

    await dashboard.openDashboard();
    const devices = [{
        name: 'Light',
        card: dashboard.lightCard,
        status: dashboard.lightStatus
    }, {
        name: 'Wireless Audio',
        card: dashboard.WirelessAudioCard,
        status: dashboard.wirelessAudioStatus
    }, {
        name: 'Roller Shades',
        card: dashboard.RollerShadesCard,
        status: dashboard.RollerShadesStatus
    },
    {
        name: 'Coffee Maker',
        card: dashboard.CoffeeMakerCard,
        status: dashboard.CoffeeMakerStatus
    }
    ]

    for (let device of devices) {
        const beforeStatus=await dashboard.getStatus(device.status)
        console.log(beforeStatus)

        await dashboard.toggleDevice(device.card)
        const AfterStatus=await dashboard.getStatus(device.status)
        console.log(AfterStatus)
        await expect(AfterStatus).not.toBe(beforeStatus)

    }
    //Temperator Widget
    const temperatureWidget = new TemperatureWidgetPage(page);
    await temperatureWidget.temparaterRate()
    //await temperatureWidget.ClickPowerBtn()

    await temperatureWidget.rotateCircleICon()
    ////

    const HumidityWidget = new HumidityWidgetPage(page)
    await HumidityWidget.HumidityTab()
    await HumidityWidget.HumidityCirc()

})