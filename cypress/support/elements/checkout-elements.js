class CheckoutElements {
    editShippingButton(){
        return cy.get('.btn').contains('Edit Shipping');
    }

    editPaymentButton(){
        return cy.get('.btn').contains('Edit Payment');
    }

    editCouponButton(){
        return cy.get('.btn').contains('Edit Coupon');
    }

    editCart(){
        return cy.get('.btn').contains('Edit Cart');
    }

    confirmOrderButton(){
        return cy.get('#checkout_btn');
    }

    cartUpdateButton(){
        return cy.get('#cart_update');
    }

    cartTotalPrice(){
        //O site está com o nome da classe com um typo
        return cy.get('.totalamout');
    }

    productName(){
        return cy.get('.checkout_heading').first();
    }

}
export default CheckoutElements;