class PaymentElements {
    couponInput(){
        return cy.get('#coupon_coupon');
    }

    applyCouponButton(){
        return cy.get('#apply_coupon_btn');
    }

    returnPolicyCheckbox(){
        return cy.get('#payment_agree');
    }

    continueButton(){
        return cy.get('.btn').contains('Continue');
    }

    alertText(){
        return cy.get('.alert-error');
    }

}
export default PaymentElements;