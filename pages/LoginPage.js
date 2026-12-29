const {expect}=require('@playwright/test');
class LoginPage{

constructor(page)
{
this.page=page;
this.username=page.getByLabel("email");
this.password=page.getByLabel("Password");
this.signIn=page.getByRole('button',{name:'Sign In'});

}

async open()
{
    await this.page.goto("/login");
}

async validateLogin(username,password)
{
    await this.username.fill(username);
await this.password.fill(password);
await this.signIn.click();

}
}
module.exports={LoginPage};