import ProductElements from "../elements/product-elements";

const productElements = new ProductElements();
const produtoFixture = require('../../fixtures/ui/produto-ui.json');

class ProductPage{
    verifyProductPage(product){
        productElements.productNameText().should('exist');
        productElements.productNameText().should('have.text',produtoFixture[product].nome);
        productElements.productPrice().should('exist');
        productElements.productPrice().contains(produtoFixture[product].preco);
        productElements.productColorSizeSelect().should('exist');
        productElements.productQuantityInput().should('exist');
        productElements.productShippingText().should('exist');
        productElements.productShippingText().should('have.text',produtoFixture[product].frete);
        productElements.addToCartButton().should('exist');
        productElements.productPrintButton().should('exist');
        productElements.addToWishListButton().should('exist');
    }

    verifyProductGuestPage(product){
        productElements.productNameText().should('exist');
        productElements.productNameText().should('have.text',produtoFixture[product].nome);
        productElements.productPrice().should('exist');
        productElements.productPrice().contains(produtoFixture[product].preco);
        productElements.productColorSizeSelect().should('exist');
        productElements.productQuantityInput().should('exist');
        productElements.productShippingText().should('exist');
        productElements.productShippingText().should('have.text',produtoFixture[product].frete);
        productElements.addToCartButton().should('exist');
        productElements.productPrintButton().should('exist');
    }

    sendProductToCart(){
        productElements.addToCartButton().click();
    }


}
export default ProductPage;