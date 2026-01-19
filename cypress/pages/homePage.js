class HomePage {
    visit() {
        cy.visit("https://unsplash.com", { failOnStatusCode: false });
    }

    clickLogin() {
        cy.contains("Log in").click();
    }

    clickFirstPhoto() {
        cy.get('a[itemprop="contentUrl"]').first().click();
    }

    goToProfilePage() {
        cy.get('button[aria-label="Profile"]').click()
        cy.contains("Account settings").click()
    }
}

export default HomePage;
