import LoginPage from "../pages/loginPage";
import HomePage from "../pages/homePage";
import PhotoDetailsPage from "../pages/photoDetailsPage";

describe("Scenario 1: Follow photographer", function () {
    const loginPage = new LoginPage();
    const homePage = new HomePage();
    const photoDetailPage = new PhotoDetailsPage();

    beforeEach(function () {
        cy.fixture("userData").then(user => {
            loginPage.visit();
            loginPage.login(user.email, user.password);
        });
    });

    afterEach(function () {
        photoDetailPage.removeBookmark();
    });

    it("Follow a photographer successfully", function () {
        homePage.clickFirstPhoto();
        photoDetailPage.clickBookmark();
        photoDetailPage.verifyBookmarked();
    });
});
