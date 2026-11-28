import CartElements from "../elements/cart-elements";

const cartElements = new CartElements();

class CartPage {
  verifyCartPage() {
    cartElements.cartTotalPrice().should("exist");
    cartElements.cartUpdateButton().should("exist");
    cartElements.checkoutButton().should("exist");
  }

  sendProductToCheckout() {
    cartElements.checkoutButton().click();
  }
}
export default CartPage;
