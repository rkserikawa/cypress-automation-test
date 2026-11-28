import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import HomePage from "../pageobjects/home-page";
import LoginRegisterPage from "../pageobjects/login-register-page";
import MyAccountPage from "../pageobjects/my-account-page";
import ProductPage from "../pageobjects/product-page";
import CartPage from "../pageobjects/cart-page";
import CheckoutPage from "../pageobjects/checkout-page";
import PaymentInformationPage from "../pageobjects/payment-information-page";
import GuestCheckoutPage from "../pageobjects/guest-checkout-page";
import OrderCompletePage from "../pageobjects/order-complete-page";

const homePage = new HomePage();
const loginRegisterPage = new LoginRegisterPage();
const myAccountPage = new MyAccountPage();
const productPage = new ProductPage();
const cartPage = new CartPage();
const checkoutPage = new CheckoutPage();
const paymentInformationPage = new PaymentInformationPage();
const guestCheckoutPage = new GuestCheckoutPage();
const orderCompletePage = new OrderCompletePage();

Given("que o usuario efetue o login com sucesso {string}", (perfil) => {
  homePage.accessStorePage();
  homePage.accessLoginRegister();
  loginRegisterPage.verifyLoginRegisterPage();
  loginRegisterPage.validLogin();
  myAccountPage.verifyAccountName(perfil);
});

When("o usuario gera um pedido com o produto {string}", (produto) => {
  homePage.searchProduct(produto);
  productPage.verifyProductPage(produto);
  productPage.sendProductToCart();
  cartPage.verifyCartPage(produto);
  cartPage.sendProductToCheckout();
  checkoutPage.verifyCheckoutPage(produto);
  checkoutPage.createOrder();
});

When(
  "o usuario gera um pedido com o produto como visitante {string}",
  (produto) => {
    homePage.searchProduct(produto);
    productPage.verifyProductGuestPage(produto);
    productPage.sendProductToCart();
    cartPage.verifyCartPage(produto);
    cartPage.sendProductToCheckout();
    loginRegisterPage.accessGuestAccount();
    guestCheckoutPage.guestCheckoutFillUserData();
    guestCheckoutPage.clickGuestCheckoutContinue();
    checkoutPage.verifyCheckoutPage(produto);
    checkoutPage.createOrder();
  },
);

When(
  "o usuario gera um pedido com o produto como visitante com endereco de entrega diferente da cobranca {string}",
  (produto) => {
    homePage.searchProduct(produto);
    productPage.verifyProductGuestPage(produto);
    productPage.sendProductToCart();
    cartPage.verifyCartPage(produto);
    cartPage.sendProductToCheckout();
    loginRegisterPage.accessGuestAccount();
    guestCheckoutPage.guestCheckoutFillUserData();
    guestCheckoutPage.guestCheckoutFillShippingAddress();
    guestCheckoutPage.clickGuestCheckoutContinue();
    checkoutPage.verifyCheckoutPage(produto);
    checkoutPage.createOrder();
  },
);

When(
  "o usuario tenta gerar um pedido com o produto {string} sem confirmar politica de retorno",
  (produto) => {
    homePage.searchProduct(produto);
    productPage.verifyProductPage(produto);
    productPage.sendProductToCart();
    cartPage.verifyCartPage(produto);
    cartPage.sendProductToCheckout();
    checkoutPage.clickEditPayment();
    paymentInformationPage.verifyPaymentPage();
    paymentInformationPage.clickContinueToCheckout();
  },
);

Then(
  "sera apresentado ao usuario a mensagem de obrigatoriedade de concordar com a politica de retorno",
  () => {
    paymentInformationPage.verifyReturnPolicyAlert();
    orderCompletePage.verifyOrderError();
  },
);

Then("o pedido sera gerado com sucesso", () => {
  orderCompletePage.verifyOrderComplete();
});
