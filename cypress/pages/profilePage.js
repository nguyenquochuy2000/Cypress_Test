class ProfilePage {
    visitAccountSettings() {
        cy.visit("https://unsplash.com/account", { failOnStatusCode: false });
    }

    clickEditProfile() {
        cy.contains("Edit profile").click();
    }

    updateUsername(newUsername) {
        cy.get('#user_username').clear().type(newUsername).should('have.value', newUsername);;
        cy.get('input[type="submit"][value="Update account"]').click();
        cy.contains('Account updated!').should("be.visible");
    }

    verifyFullName(fullName) {
        cy.contains(fullName).should("be.visible");
    }
}

export default ProfilePage;
