import MyAccountDashboardElements from "../elements/my-account-elements";

const myAccountDashboardElements = new MyAccountDashboardElements();
const loginFixture = require('../../fixtures/ui/login-ui.json');

class MyAccountPage {
    verifyMyAccountPage() {
        myAccountDashboardElements.myAccountDashboardTitle().should('exist');
        myAccountDashboardElements.myAccountDashboardName().should('exist');
    }

    verifyAccountName(perfil) {
        cy.readTextFromElement(myAccountDashboardElements.myAccountDashboardName());
        myAccountDashboardElements.myAccountDashboardName().should('have.text', loginFixture[perfil].nome);
    }

}

export default MyAccountPage;