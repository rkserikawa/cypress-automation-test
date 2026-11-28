import HomeElements from "../elements/home-elements";


const homeElements = new HomeElements();
const fixtureProduto = require("../../fixtures/ui/produto-ui.json");

class HomePage {
  accessStorePage() {
    cy.visit(Cypress.config("baseUrl"));
    cy.waitUntil(function() {
      return cy.get('#text').should('not.exist');
    },'timeout: 30000');
  }

  accessLoginRegister() {
    homeElements.loginRegisterButton().click();
  }

  clickHomeButton() {
    homeElements.homeButton().click();
  }

  searchProduct(product) {
    homeElements.searchInput().type(fixtureProduto[product].search);
    homeElements.searchButton().click({ force: true });
  }

  verifyHomePage() {
    homeElements.homeButton().should("exist");
    homeElements.loginRegisterButton().should("exist");
    homeElements.searchInput().should("exist");
  }
}
export default HomePage;
