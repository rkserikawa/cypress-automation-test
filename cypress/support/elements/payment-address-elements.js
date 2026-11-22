class PaymentAdressElements {
    
    firstNameInput() {
        return cy.get('#Address2Frm_firstname');
    }

    lastNameInput() {
        return cy.get('#Address2Frm_lastname');
    }

    companyInput() {
        return cy.get('#Address2Frm_company');
    }

    address1Input() {
        return cy.get('#Address2Frm_address_1');
    }

    address2Input() {
        return cy.get('#Address2Frm_address_2');
    }

    cityInput() {
        return cy.get('#Address2Frm_city');
    }

    regionStateSelect() {
        return cy.get('#Address2Frm_zone_id');
    }

    zipCodeInput() {
        return cy.get('#Address2Frm_postcode');
    }

    countrySelect() {
        return cy.get('#Address2Frm_country_id');
    }

    errorMessage(){
        return cy.get('.help-block');
    }

}
export default PaymentAdressElements;