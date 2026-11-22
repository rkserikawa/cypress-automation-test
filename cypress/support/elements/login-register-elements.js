class LoginRegisterElements {
    alertError() {
        return cy.get('.alert-error');
    }
    
    registerRadio() {
        return cy.get('#accountFrm_accountregister');
    }

    guestRadio() {
        return cy.get('#accountFrm_accountguest');
    }

    registerButton() {
        return cy.get('button').contains('Continue');
    }

    loginNameInput() {
        return cy.get('#loginFrm_loginname');
    }

    passwordInput() {
        return cy.get('#loginFrm_password');
    }

    loginButton() {
        return cy.get('button').contains('Login');
    }

    forgotPasswordLink() {
        return cy.contains('Forgot your password?');
    }

    forgotPasswordLogin() {
        return cy.contains('Forgot your login?');
    }

}
export default LoginRegisterElements;