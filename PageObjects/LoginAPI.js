class LoginAPI {
    constructor(request) {
        this.request = request;
        this.loginUrl = 'https://rahulshettyacademy.com/api/ecom/auth/login';
    }

    async login(userEmail, userPassword) {
        return this.request.post(this.loginUrl, {
            data: { userEmail, userPassword }
        });
    }
}

module.exports = { LoginAPI };
