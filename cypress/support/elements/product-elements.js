class ProductElements {
    productNameText(){
        return cy.get('.bgnone');
    }

    productPrice(){
        return cy.get('.productfilneprice');
    }

    productColorSizeSelect(){
        return cy.get('#option353');
    }

    productQuantityInput(){
        return cy.get('#product_quantity');
    }

    productShippingText(){
        return cy.get('.control-label').contains('Free Shipping');
    }

    addToCartButton(){
        return cy.get('.cart');
    }

    addToWishListButton(){
        return cy.get('.wishlist_add');
    }

    removeToWishListButton(){
        return cy.get('.wishlist_remove');
    }

    productPrintButton(){
        return cy.get('.productprint');
    }

}
export default ProductElements;