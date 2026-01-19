class LoginPage {
    visit() {
        cy.visit("https://unsplash.com/login", { failOnStatusCode: false });
    }

    login(email, password) {
        cy.get('input[name="email"]').type(email, { log: false });
        cy.get('input[name="password"]').type(password, { log: false });
        cy.get('button[type="submit"][value="Login"]').click();
    }
}

export default LoginPage;