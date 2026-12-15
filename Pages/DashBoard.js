//Dashboard contain d/f tabs and screen

class dashboardpage {
    constructor(page) {
        this.FormsTab = page.getByText('Forms', { exact: true })
        this.FormLayouts = page.getByText('Form Layouts', { exact: true })

        this.datePicket = page.getByText('Datepicker', { exact: true })

        this.page = page
        this.lightCard = page.locator('ngx-status-card').filter({ hasText: 'Light' })
        this.lightStatus = this.lightCard.locator('.status')

        //Roller Shades card
        this.RollerShadesCard = page.locator('ngx-status-card').filter({ hasText: 'Roller Shades' })
        this.RollerShadesStatus = this.RollerShadesCard.locator('.status')

        //Wireless audio card
        this.WirelessAudioCard = page.locator('ngx-status-card').filter({ hasText: 'Wireless Audio' })
        this.wirelessAudioStatus = this.WirelessAudioCard.locator('.status')
        //card
        this.CoffeeMakerCard = page.locator('ngx-status-card').filter({ hasText: 'Coffee Maker' })
        this.CoffeeMakerStatus = this.CoffeeMakerCard.locator('.status')

        this.electricityConsumption = page.getByText(
            'Electricity Consumption',
            { exact: true })

        this.ModalAndOverlays=page.getByText('Modal & Overlays',{exact:true})
        this.Dialog=page.getByText('Dialog', {exact:true})

        this.authTab=page.getByText('Auth', {exact:true})
        this.authLogin=page.getByText('Login',{exact:true})
        this.authRegistration=page.getByText('Register',{exact:true})

        this.TableAndDataTab=page.getByText('Tables & Data')
        this.SmartTable=page.getByText('Smart Table')

    }

    async openDashboard() {
        await this.page.goto('/pages/iot-dashboard')
    }
    async FormsMainTab() {
        await this.FormsTab.click()

    }

    async FormLayoutPage() {
        
        await this.FormLayouts.click()
    }

    async DatePickerSubTab() {
        await this.datePicket.click()
    }


    async getStatus(SetStatus) {
        return (await SetStatus.innerText()).trim()
    }
    async toggleDevice(deviceCard) {
        await deviceCard.click()
    }
    async ModalAndOverlaysMainMenu(){
        await this.ModalAndOverlays.click()
    }
    async DialogMenu(){
        await this.Dialog.click()
    }
    async authTabClick(){
        await this.authTab.click()
    }
    async authLogintabClick(){
        await this.authLogin.click()
    }
    async authRegistrationClick(){
        await this.authRegistration.click()
    }
    async TableAndDataTabClick(){
        await this.TableAndDataTab.click()
    }
    async SmartTableSubtabClick(){
        await this.SmartTable.click()
    }
}

class TemperatureWidgetPage {
    constructor(page) {
        this.page = page
        this.temparatureTab = page.getByText('Temperature', { exact: true })
        this.TemperatureWidget = page.locator('ngx-temperature nb-card')
        this.Humidity = page.getByText('Humidity', { exact: true })

        this.TemperatureCircleIcon = this.TemperatureWidget.locator('[tabtitle="Temperature"] circle')
        this.Celsius = this.TemperatureWidget.locator('.slider-value-container .temperature')
        //this.PowerButton = this.TemperatureWidget.locator('button.power-bg').first()
        this.PowerButton = this.TemperatureWidget.getByRole('button');


    }
    async temparaterRate() {
        await this.temparatureTab.click()
    }
    async humidityRate() {
        await this.Humidity.click()
    }
    async ClickPowerBtn() {
        await this.PowerButton.click()
    }
    async getCelsiustemperature() {
        return (await this.Celsius.innerText()).trim()
    }

    async rotateCircleICon() {
        const circle = this.TemperatureCircleIcon.first()
        const box = await circle.boundingBox()
        if (!box) {
            throw new Error('Temparature circle not found')
        }
        await this.page.mouse.move(
            box.x + box.width / 2,
            box.y + box.height / 2
        )
        await this.page.mouse.down()
        await this.page.mouse.move(
            box.x + box.width / 2 + 50,
            box.y + box.height / 2 - 20,
            { steps: 10 }
        );
        await this.page.mouse.up();
        const temparature = await this.getCelsiustemperature()
        console.log('current temparature:', temparature)

    }
}
//Humidity pina click cheyyali Humidity percentage read cheyyali taruvatha circile Icon pi click chesi dhanni middle position ki drag chesinaka malli percentage chusukovali after power button pi click chesi malli percentage read cheyyali
//Humidity click
class HumidityWidgetPage {
    constructor(page) {
        this.page = page
        this.HumidityWidgetTab = page.getByText('Humidity', { exact: true })
        this.TemperatureWidget = page.locator('ngx-temperature nb-card')

        //this.HumidityPowerBtn=page.locator('')
        this.HumidityPercentage = page.locator('.slider-value-container .humidity ')
        this.HumidityCircle = this.TemperatureWidget.locator('[tabtitle="Humidity"] circle')
    }

    async HumidityTab() {
        await this.HumidityWidgetTab.click()
    }
    async getHumidityPer() {
        return (await this.HumidityPercentage.innerText()).trim()
    }
    async HumidityCirc() {
        const HumidityCir = this.HumidityCircle.last()
        const HumidityBox = await HumidityCir.boundingBox()

        if (!HumidityBox) {
            throw new Error('Circle not found')
        }
        await this.page.mouse.move(
            HumidityBox.x + HumidityBox.width / 2,
            HumidityBox.y + HumidityBox.height / 2
        )
        await this.page.mouse.down()
        await this.page.mouse.move(
            HumidityBox.x + HumidityBox.width / 2 + 50,
            HumidityBox.y + HumidityBox.height / 2 - 20,
            { steps: 10 }
        )
        await this.page.mouse.up()
        const currentHumidity = await this.getHumidityPer()
        console.log("current Humidity percentage:", currentHumidity)

    }

}




module.exports = { TemperatureWidgetPage, dashboardpage, HumidityWidgetPage }

