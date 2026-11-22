class CartElements {

    checkoutButton(){
        return cy.get('#cart_checkout1');
    }

    cartUpdateButton(){
        return cy.get('#cart_update');
    }

    cartTotalPrice(){
        //O site está com o nome da classe com um typo
        return cy.get('.totalamout');
    }

}
export default CartElements;