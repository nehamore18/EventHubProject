class EventsPage{

constructor(page)
{
    this.page=page;
    this.searchbox= page.getByPlaceholder("Search events, venues…");
    this.categoryDropdown=page.locator("select").nth(0);
    this.citiesDropdown=page.locator("select").nth(1);
    this.eventCards=page.getByTestId("event-card");
    this.resetfilter=page.getByRole('button',{name:'Clear filters'});

}

async openEventsPage()
{
    await this.page.goto("/events");
}

async searchEvents(searchtext)
{
  await this.searchbox.fill(searchtext);

}

async chooseCategories(category)
{
  
  await this.categoryDropdown.selectOption(category);
 
}


async chooseCities(city)
{
  
  await this.citiesDropdown.selectOption(city);
}

async resetFilter()
{
  
  await this.resetfilter.click();
  
}

async getEventCardTitle()
{
    return this.eventCards.filter({hasText:'World Tech Summit'});
}
}
module.exports={EventsPage};