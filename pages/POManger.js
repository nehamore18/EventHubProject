const{LoginPage}=require('./LoginPage.js');
const{EventsPage}=require('./EventsPage.js');
class POManager{

constructor(page)
{
    this.page=page;  
    this.loginpage=new LoginPage(page);
    this.eventspage=new EventsPage(page);
}

getLoginPage()
{
    return this.loginpage;
}

getEventsPage()
{
    return this.eventspage;
}
};
module.exports={POManager};