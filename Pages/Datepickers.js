const { expect } = require('@playwright/test');

class CommanDatePicker {
    constructor(page) {
        this.FormPicker = page.getByPlaceholder('Form Picker')
        this.Calendar = page.locator('nb-calendar')

        this.CalenderViewMode = page.locator('nb-calendar nb-calendar-view-mode')

        this.PreviousMonth = this.Calendar.locator('button.prev-month')
        this.nextMonth = this.Calendar.locator('button.next-month')
    }
    async speceficDateSelection(targetDate) { //Target date
        await this.FormPicker.click()
        await expect(this.Calendar).toBeVisible()

        //this target obeject reprecentd target date
        const target = new Date(targetDate)
        if (Number.isNaN(target.getTime())) {
            throw new Error(`Invalid date: ${targetDate}`)

        }
        const targetMonth = target.getMonth()
        const targetYear = target.getFullYear()

        while (true) {
            const CurrentView = (await this.CalenderViewMode.textContent()).trim()
            console.log('Current Date Picker view:', CurrentView)
            const [currentMonth, currentYear] = CurrentView.split(' ')
            //this current object represent current date
            const current = new Date(`${currentMonth} 1, ${currentYear}`)
            if (current.getMonth() === targetMonth &&
                current.getFullYear() === targetYear
            ) {
                break
            }
            if (current.getTime() < new Date(targetYear, targetMonth, 1).getTime()) {
                await this.nextMonth.click()
            }
            else {
                await this.PreviousMonth.click()
            }
        }
        await this.Calendar
            .locator('nb-calendar-day-cell.day-cell:not(.bounding-month)')
            .filter({ hasText: String(target.getDate()) })
            .click();
    }
}
module.exports = { CommanDatePicker }