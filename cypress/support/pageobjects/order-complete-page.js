import OrderCompleteElements from "../elements/order-complete-elements";

const orderCompleteElements = new OrderCompleteElements();

class OrderCompletePage {
  verifyOrderComplete() {
    cy.url().should('contain','checkout/success');
    cy.assertElementText(orderCompleteElements.orderProcessedText(),
    'Your Order Has Been Processed!',
    'Será apresentada a mensagem de pedido gerado');
  }

  verifyOrderError() {
    cy.url().should('not.contain','checkout/success');
  }
}

export default OrderCompletePage;
