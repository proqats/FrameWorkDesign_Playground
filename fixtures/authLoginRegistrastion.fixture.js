const {test:base, expect}=require ('@playwright/test')
const {RegistrationAndLogin}=require ('../Pages/AuthRegistrationAndLogin')

//created fixture for POM

const test=base.extend({
authPage: async ({page}, use)=>{
    const authPage=new RegistrationAndLogin(page)
    await use(authPage)
},
registrationData: async ({}, use)=>{
    const uniqueNumber=Date.now()
    const user={
        fullName: 'umashankar',
        email: `umashankar${uniqueNumber}@gmail.com`,
        password:'test@123'
    }


    await use(user)
}
});
module.exports={test, expect}
