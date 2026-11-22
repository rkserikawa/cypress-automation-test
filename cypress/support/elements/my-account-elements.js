class MyAccountDashboardElements {
    myAccountDashboardTitle(){
        return cy.get('.maintext'); 
    }

    myAccountDashboardName(){
        return cy.get('.subtext');
        
    }
}

export default MyAccountDashboardElements;