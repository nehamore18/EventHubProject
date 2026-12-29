const {test,expect}=require('@playwright/test');
const{POManager}=require('../pages/POManger.js');
const logindata=JSON.parse(JSON.stringify(require('../utlis/loginTestData.json')));

for(const data of logindata)
    {

test(`Login validation- ${data.spec}`, async({page})=>
  {
    await page.goto("/login");
    const Pomanager=new POManager(page);
    const loginPage=Pomanager.getLoginPage();
    await loginPage.validateLogin(data.username,data.password);

    if(data.spec.includes("ValidUser"))
    {
     
     await expect(page.getByRole('link',{name:'Browse Events →'})).toBeVisible();   
     await expect(page.getByRole('heading',{name:'Discover & Book Amazing Events'})).toBeVisible();
     await expect(page.getByTestId('user-email-display')).toBeVisible();
     await expect(page.getByRole('button',{name:'Logout'})).toBeVisible();
    }
    else {
      await expect(page).toHaveURL(/\/login/);
    }
    
});
}

test('Guard spec validation',async({page})=>
{

await page.goto('/bookings');
await expect(page).toHaveURL(/\/login/);


})






