class LoginPage {
    constructor(page) {
        this.page = page;
        // Selectors
        this.usernameInput = '#input-1'; 
        this.passwordInput = '#input-2'; 
        this.loginButton = '//button[@type="submit"]'; 
       
    }

    async navigate() {
      
        await this.page.goto('https://community.cloud.automationanywhere.digital/');
    }

    async login(username, password) {
      
        await this.page.fill('input[name="username"]', username);
    
        await this.page.fill('input[name="password"]', password);
        await this.page.click(this.loginButton);
    }
}
module.exports = { LoginPage };