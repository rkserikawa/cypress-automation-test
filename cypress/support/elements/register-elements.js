class RegisterElements {
    firstNameInput() {
        return cy.get('#AccountFrm_firstname');
    }

    lastNameInput() {
        return cy.get('#AccountFrm_lastname');
    }

    emailInput() {
        return cy.get('#AccountFrm_email');
    }

    telephoneInput() {
        return cy.get('#AccountFrm_telephone');
    }

    faxInput() {
        return cy.get('#AccountFrm_fax');
    }

    companyInput() {
        return cy.get('#AccountFrm_company');
    }

    address1Input() {
        return cy.get('#AccountFrm_address_1');
    }

    address2Input() {
        return cy.get('#AccountFrm_address_2');
    }

    cityInput() {
        return cy.get('#AccountFrm_city');
    }

    regionStateSelect() {
        return cy.get('#AccountFrm_zone_id');
    }

    zipCodeInput() {
        return cy.get('#AccountFrm_postcode');
    }

    countrySelect() {
        return cy.get('#AccountFrm_country_id');
    }

    loginNameInput() {
        return cy.get('#AccountFrm_loginname');
    }

    passwordInput() {
        return cy.get('#AccountFrm_password');
    }

    passwordConfirmInput() {
        return cy.get('#AccountFrm_confirm');
    }

    subscribeYesRadio() {
        return cy.get('#AccountFrm_newsletter1');
    }

    subscribeNoRadio() {
        return cy.get('#AccountFrm_newsletter0');
    }

    privacyPolicyCheckbox() {
        return cy.get('#AccountFrm_agree');
    }

    registerButton() {
        return cy.get('button').contains('Continue');
    }

    errorMessageText(){
        return cy.get('.help-block');
    }

    sucessMessageText() {
        return cy.get('.maintext');
    }
}
export default RegisterElements;