class HomeElements {
    homeButton(){
        return cy.get('.logo');
    }

    loginRegisterButton(){
        return cy.get('#customer_menu_top');
    }

    accountMenu(){
        return cy.get('.menu_text');
    }

    searchInput(){
        return cy.get('#filter_keyword');
    }

    searchButton(){
        return cy.get('.button-in-search');
    }

}
export default HomeElements;