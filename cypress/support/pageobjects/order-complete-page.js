import OrderCompleteElements from "../elements/order-complete-elements";

const orderCompleteElements = new OrderCompleteElements();

class OrderCompletePage {
    verifyOrderComplete() {
        orderCompleteElements.orderProcessedText().should('exist');
        orderCompleteElements.orderProcessedText().should('have.text',' Your Order Has Been Processed!');
    }

    verifyOrderError() {
        orderCompleteElements.orderProcessedText().should('not.have.text',' Your Order Has Been Processed!');
    }
}

export default OrderCompletePage;