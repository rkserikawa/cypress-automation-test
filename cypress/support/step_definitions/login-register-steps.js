import { Given, When, And, Then } from "@badeball/cypress-cucumber-preprocessor";

import HomePage from "../pageobjects/home-page";
import LoginRegisterPage from "../pageobjects/login-register-page";
import MyAccountPage from "../pageobjects/my-account-page";

const homePage = new HomePage();
const loginRegisterPage = new LoginRegisterPage();
const myAccountPage = new MyAccountPage();


When('o usuario acessa a pagina de registro login efetuando o login com o perfil {string}',(perfil) => {
    homePage.accessLoginRegister();
    loginRegisterPage.verifyLoginRegisterPage();
    loginRegisterPage.login(perfil);
});

Then('o usuario sera logado a loja apresentando o nome {string} no dashboard do usuario', (nome) => {
    myAccountPage.verifyMyAccountPage();
    myAccountPage.verifyAccountName(nome);
});

Then('o login nao sera efetuado com uma mensagem informando que o email ou a senha estao incorretos', () => {
    loginRegisterPage.verifyLoginErrorMessage();
});