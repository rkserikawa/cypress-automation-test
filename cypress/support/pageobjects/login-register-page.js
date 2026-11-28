import LoginRegisterElements from "../elements/login-register-elements";

const loginRegisterElements = new LoginRegisterElements();
const loginFixture = require("../../fixtures/ui/login-ui.json");

class LoginRegisterPage {
  verifyLoginRegisterPage() {
    loginRegisterElements.registerRadio().should("exist");
    loginRegisterElements.guestRadio().should("not.exist");
    loginRegisterElements.registerButton().should("exist");
    loginRegisterElements.loginNameInput().should("exist");
    loginRegisterElements.passwordInput().should("exist");
    loginRegisterElements.loginButton().should("exist");
    loginRegisterElements.forgotPasswordLogin().should("exist");
    loginRegisterElements.forgotPasswordLink().should("exist");
  }

  accessRegisterAccount() {
    loginRegisterElements.registerRadio().click();
    loginRegisterElements.registerButton().click();
  }

  accessGuestAccount() {
    loginRegisterElements.guestRadio().click();
    loginRegisterElements.registerButton().click();
  }

  validLogin(){
    cy.env(['login_ui', 'senha_ui']).then(({login_ui, senha_ui})=> {
      loginRegisterElements.loginNameInput().type(login_ui, { log: false });
      loginRegisterElements.passwordInput().type(senha_ui, { log: false });
      loginRegisterElements.loginButton().click();
    });

  }

  invalidLogin(perfil) {
    loginRegisterElements.loginNameInput().type(loginFixture[perfil].login);
    loginRegisterElements.passwordInput().type(loginFixture[perfil].senha);
    loginRegisterElements.loginButton().click();
  }

  verifyLoginErrorMessage() {
    loginRegisterElements.alertError().should("exist");
  }
}
export default LoginRegisterPage;
