import PaymentElements from '../elements/payment-elements';

const paymentElements = new PaymentElements();
const produtoFixture = require('../../fixtures/ui/produto-ui.json');

class PaymentInformationPage{
    verifyPaymentPage(product){
        paymentElements.couponInput().should('exist');
        paymentElements.couponInput().should('exist');
        paymentElements.returnPolicyCheckbox().should('exist');
        paymentElements.continueButton().should('exist');
    }

    checkReturnPolicy(){
        paymentElements.returnPolicyCheckbox().click({force: true});
    }

    clickContinueToCheckout(){
        paymentElements.continueButton().click({force: true});
    }
    
    verifyReturnPolicyAlert(){
        paymentElements.alertText().should('exist');
    }


}
export default PaymentInformationPage;