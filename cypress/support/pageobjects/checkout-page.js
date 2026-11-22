import CheckoutElements from '../../support/elements/checkout-elements';

const checkoutElements = new CheckoutElements();
const produtoFixture = require('../../fixtures/ui/produto-ui.json');

class CheckoutPage{
    verifyCheckoutPage(product){
        checkoutElements.editShippingButton().should('exist');
        checkoutElements.editPaymentButton().should('exist');
        checkoutElements.editCouponButton().should('exist');
        checkoutElements.productName().should('have.text',produtoFixture[product].nome);
        checkoutElements.confirmOrderButton().should('exist');
    }

    clickEditPayment(){
        checkoutElements.editPaymentButton().click({force: true});
    }

    createOrder(){
        checkoutElements.confirmOrderButton().click();
    }


}
export default CheckoutPage;