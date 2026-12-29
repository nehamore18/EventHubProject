const {test,expect}=require('@playwright/test');
const{POManager}=require('../pages/POManger.js');
const logindata=JSON.parse(JSON.stringify(require('../utlis/loginTestData.json')));
const eventsdata=JSON.parse(JSON.stringify(require('../utlis/eventsTestData.json')));
const validUser = logindata.find(data => data.spec === 'ValidUser');

test.describe('Events', () => {
  let loginPage;
  let eventsPage;

  test.beforeEach(async ({ page }) => {
    const poManager = new POManager(page);
    loginPage = poManager.getLoginPage();
    eventsPage=poManager.getEventsPage();
    await loginPage.open();
    await loginPage.validateLogin(validUser.username,validUser.password);
    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
    await eventsPage.openEventsPage();
  });


test('Filtered search spec', async({page})=>
  {
    await expect(page.getByText("Upcoming Events")).toBeVisible();
    await eventsPage.searchEvents(eventsdata.searchtext);
    await eventsPage.chooseCategories(eventsdata.category);
    await eventsPage.chooseCities(eventsdata.city);
    await expect(eventsPage.eventCards).toHaveCount(1);
    const matchCard= await eventsPage.getEventCardTitle();
    await expect(matchCard).toBeVisible();
    const seatPrice=await matchCard.locator("p").innerText();
    expect(seatPrice.trim()).not.toBe('');
   const seatsText=await matchCard.getByText(/seats left!/i).innerText();
    expect(parseInt(seatsText)).toBeGreaterThanOrEqual(0);
    await matchCard.getByRole("link",{name:"Book Now",exact:true}).click();
   await expect(page).toHaveURL(/\/events\//);
   await expect(page.getByRole("heading",{level:1,name:eventsdata.expectedTitle,exact:true})).toBeVisible();
   const detailPriceSection=page.getByText("Price per ticket",{exact:true}).locator("..");
   await expect(detailPriceSection.getByText(seatPrice,{exact:true})).toBeVisible();
    
    
  });

  test('catalog spec',async()=>
  {
    await eventsPage.searchEvents(eventsdata.searchtext);
  await eventsPage.chooseCategories(eventsdata.category);
  await eventsPage.chooseCities(eventsdata.city);
    await expect(eventsPage.resetfilter).toBeVisible();
    await eventsPage.resetFilter();
    await expect.poll(() => eventsPage.eventCards.count())
      .toBeGreaterThanOrEqual(3);

    const cards = await eventsPage.eventCards.all();
    for (const card of cards) {
      const title = card.getByRole('heading', { level: 3 });
      await expect(title).toBeVisible();
      expect((await title.innerText()).trim()).not.toBe('');
      await expect(card.getByRole('link', {
        name: 'Book Now',
        exact: true
      })).toBeVisible();
    }
  })
   
});