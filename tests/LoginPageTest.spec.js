const {test,expect}=require('@playwright/test');
const{POManager}=require('../pages/POManger.js');
const logindata=JSON.parse(JSON.stringify(require('../utlis/loginTestData.json')));
const validUser = logindata.find(data => data.spec === 'ValidUser');
const invalidUser = logindata.find(data => data.spec === 'InvalidUser');

test.describe('Login', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    const poManager = new POManager(page);
    loginPage = poManager.getLoginPage();
    await loginPage.open();
  });


test('Valid user login', async({page})=>
  {
    
    
    await loginPage.validateLogin(validUser.username,validUser.password);     
     await expect(page.getByRole('link',{name:'Browse Events →'})).toBeVisible();   
     await expect(page.getByRole('heading',{name:'Discover & Book Amazing Events'})).toBeVisible();
     await expect(page.getByTestId('user-email-display')).toContainText(validUser.username);
     await expect(page.getByRole('button',{name:'Logout'})).toBeVisible();
  });

   test('Invalid user stays on login and sees an error', async ({ page }) => {
  await loginPage.validateLogin(invalidUser.username, invalidUser.password);
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByRole('alert')).toBeVisible();
});
});

test('Guard spec validation',async({page})=>
{

await page.goto('/bookings');
await expect(page).toHaveURL(/\/login/);
});






