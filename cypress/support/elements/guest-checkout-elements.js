class GuestCheckoutElements {

    firstNameInput() {
        return cy.get('#guestFrm_firstname');
    }

    lastNameInput() {
        return cy.get('#guestFrm_lastname');
    }

    emailInput() {
        return cy.get('#guestFrm_email');
    }

    telephoneInput() {
        return cy.get('#guestFrm_telephone');
    }

    faxInput() {
        return cy.get('#guestFrm_fax');
    }

    companyInput() {
        return cy.get('#guestFrm_company');
    }

    address1Input() {
        return cy.get('#guestFrm_address_1');
    }

    address2Input() {
        return cy.get('#guestFrm_address_2');
    }

    cityInput() {
        return cy.get('#guestFrm_city');
    }

    regionStateSelect() {
        return cy.get('#guestFrm_zone_id');
    }

    zipCodeInput() {
        return cy.get('#guestFrm_postcode');
    }

    countrySelect() {
        return cy.get('#guestFrm_country_id');
    }

    separateShippingAddressCheckbox(){
        return cy.get('#guestFrm_shipping_indicator');
    }

    firstNameShippingInput() {
        return cy.get('#guestFrm_shipping_firstname');
    }

    lastNameShippingInput() {
        return cy.get('#guestFrm_shipping_lastname');
    }

    companyShippingInput() {
        return cy.get('#guestFrm_shipping_company');
    }

    address1ShippingInput() {
        return cy.get('#guestFrm_shipping_address_1');
    }

    address2ShippingInput() {
        return cy.get('#guestFrm_shipping_address_2');
    }

    cityShippingInput() {
        return cy.get('#guestFrm_shipping_city');
    }

    regionStateShippingSelect() {
        return cy.get('#guestFrm_shipping_zone_id');
    }

    zipCodeShippingInput() {
        return cy.get('#guestFrm_shipping_postcode');
    }

    countryShippingSelect() {
        return cy.get('#guestFrm_shipping_country_id');
    }

    continueButton() {
        return cy.get('button').contains('Continue');
    }

    errorMessageText(){
        return cy.get('.help-block');
    }

    sucessMessageText() {
        return cy.get('.maintext');
    }
}

export default GuestCheckoutElements;