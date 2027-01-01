class LoginPage
{
    constructor(page)
    {
        this.page = page;
        this.userName = page.getByPlaceholder('email@example.com');
        this.password = page.getByPlaceholder('enter your passsword');
        this.sighInButton = page.getByRole('button', { name: 'Login', exact: true });


    }

    async goTo()
    {
     this.page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    }
    async login(userName,password)
    {
    await this.userName.fill(userName);
    await this.password.fill(password);
    await this.sighInButton.click();
    }
}
module.exports={LoginPage};