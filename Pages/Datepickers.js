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


/*class DatePickerWithRange {
    constructor(page) {
        this.page = page
        this.DateWithRange = page.getByPlaceholder('Range Picker')//Input field
        this.calendar=page.locator('nb-datepicker-container')
        this.CalenderView = page.locator('nb-card nb-calendar-view-mode')
        this.previousmonth = page.locator('button.prev-month')
        this.nextMonth = page.locator('button.next-month')
        this.CalenderWithRangeSelection = page.locator('nb-calendar-range')//calender
    }

    /*async SelectDateRange(startDate, endDate) {

        const target=new Date(startDate)
        const end =new Date(endDate)
        // click on date picker field
        await this.DateWithRange.click()    
        //we can see the calendar
        await expect(this.calendar).toBeVisible()
        while(true){

        const currentView=(await this.CalenderView.textContent()).trim()

        const [currentMonth , currentYear]=currentView.split(' ')
        const DisplayDate=new Date(`${currentMonth} 1,${currentYear}`)

        const target=new Date(month, year, 1)
        if(DisplayDate.getMonth() === month &&
            DisplayDate.getFullYear == year
        ){
            break
        }
        if(D)

        }

    }

}
module.exports = { CommanDatePicker, DatePickerWithRange }

/**
 * const { expect } = require('@playwright/test');

class DatePickerWithRange {
    constructor(page) {
        this.page = page;

        this.rangeInput = page.getByPlaceholder('Range Picker');
        this.calendar = page.locator('nb-calendar-range');

        this.calendarView =
            page.locator('nb-calendar-view-mode');

        this.previousMonth =
            page.locator('button.prev-month');

        this.nextMonth =
            page.locator('button.next-month');
    }

    async navigateToMonth(targetDate) {

        const targetMonth = targetDate.getMonth();
        const targetYear = targetDate.getFullYear();

        while (true) {

            const currentView =
                (await this.calendarView.textContent()).trim();

            const [currentMonth, currentYear] =
                currentView.split(' ');

            const currentDate =
                new Date(`${currentMonth} 1, ${currentYear}`);

            if (
                currentDate.getMonth() === targetMonth &&
                currentDate.getFullYear() === targetYear
            ) {
                break;
            }

            if (
                currentDate.getTime() >
                new Date(targetYear, targetMonth, 1).getTime()
            ) {
                await this.previousMonth.click();
            } else {
                await this.nextMonth.click();
            }
        }
    }

    async selectDate(targetDate) {

        await this.navigateToMonth(targetDate);

        await this.calendar
            .locator(
                'nb-calendar-range-day-cell.day-cell:not(.bounding-month)'
            )
            .filter({
                hasText: String(targetDate.getDate())
            })
            .first()
            .click();
    }

    async selectDateRange(startDate, endDate) {

        await this.rangeInput.click();

        await expect(this.calendar).toBeVisible();

        const start = new Date(startDate);
        const end = new Date(endDate);

        if (
            Number.isNaN(start.getTime()) ||
            Number.isNaN(end.getTime())
        ) {
            throw new Error(
                `Invalid Date Range: ${startDate} - ${endDate}`
            );
        }

        await this.selectDate(start);
        await this.selectDate(end);
    }
}

*/
