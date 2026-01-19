import LoginPage from "../pages/loginPage";
import ProfilePage from "../pages/profilePage";
import HomePage from "../pages/homePage";

describe("Scenario 2: Update username", function () {
    const loginPage = new LoginPage();
    const profilePage = new ProfilePage();
    const homePage = new HomePage();
    const newUsername = `qa_${Date.now()}`;
    let user;

    before(function () {
        cy.fixture("userData").then(function (data) {
            user = data;
        });
    });

    beforeEach(function () {
        loginPage.visit();
        loginPage.login(user.email, user.password);
        homePage.goToProfilePage()
    });

    it("Update username and verify profile page", function () {
        profilePage.updateUsername(newUsername);
        cy.visit(`https://unsplash.com/@${newUsername}`, { failOnStatusCode: false });
        profilePage.verifyFullName(user.fullName);
    });
});
