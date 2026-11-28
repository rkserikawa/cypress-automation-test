import MyAccountDashboardElements from "../elements/my-account-elements";

const myAccountDashboardElements = new MyAccountDashboardElements();
const loginFixture = require("../../fixtures/ui/login-ui.json");

class MyAccountPage {
  verifyMyAccountPage() {
    myAccountDashboardElements.myAccountDashboardTitle().should("exist");
    myAccountDashboardElements.myAccountDashboardName().should("exist");
  }

  verifyAccountName(perfil) {
    cy.assertElementText(myAccountDashboardElements.myAccountDashboardName(),
      loginFixture[perfil].nome,
      'O nome do usuário logado deveria ser apresentado na descrição do "My Dashboard"');
  }
}

export default MyAccountPage;
