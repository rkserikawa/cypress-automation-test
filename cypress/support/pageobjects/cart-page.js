import CartElements from "../elements/cart-elements";

const cartElements = new CartElements();
const produtoFixture = require('../../fixtures/ui/produto-ui.json');

class CartPage{
    verifyCartPage(product){
        cartElements.cartTotalPrice().should('exist');
        cartElements.cartUpdateButton().should('exist');
        cartElements.checkoutButton().should('exist');
    }

    sendProductToCheckout(){
        cartElements.checkoutButton().click();
    }


}
export default CartPage;