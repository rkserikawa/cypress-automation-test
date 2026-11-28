import PaymentElements from "../elements/payment-elements";

const paymentElements = new PaymentElements();

class PaymentInformationPage {
  verifyPaymentPage() {
    paymentElements.couponInput().should("exist");
    paymentElements.couponInput().should("exist");
    paymentElements.returnPolicyCheckbox().should("exist");
    paymentElements.continueButton().should("exist");
  }

  checkReturnPolicy() {
    paymentElements.returnPolicyCheckbox().click({ force: true });
  }

  clickContinueToCheckout() {
    paymentElements.continueButton().click({ force: true });
  }

  verifyReturnPolicyAlert() {
    paymentElements.alertText().should("exist");
  }
}
export default PaymentInformationPage;
