import { Given, When, And, Then } from "@badeball/cypress-cucumber-preprocessor";

import HomePage from "../pageobjects/home-page";
import LoginRegisterPage from "../pageobjects/login-register-page";
import MyAccountPage from "../pageobjects/my-account-page";
import RegisterPage from "../pageobjects/register-page";

const homePage = new HomePage();
const loginRegisterPage = new LoginRegisterPage();
const myAccountPage = new MyAccountPage();
const registerPage = new RegisterPage();

Given('que o usuario acesse a loja optando por efetuar o cadastro', () =>{
    homePage.accessStorePage();
    homePage.accessLoginRegister();
    loginRegisterPage.accessRegisterAccount();
});

When('o usuario preenche somente os campos obrigatorios confirmando o registro',() => {
    registerPage.fillRequiredFields();
});

When('o usuario preenche todos os campos obrigatorios menos Primeiro Nome',() => {
    registerPage.verifyFirstNameRequired();
});

When('o usuario preenche todos os campos obrigatorios menos Sobrenome',() => {
    registerPage.verifyLastNameRequired();
});

Then('o usuario tera seu cadastro completo com uma mensagem de sucesso', () => {
    registerPage.verifySucessMessage();
});

Then('o cadastro nao sera efetuado com a mensagem {string}', (mensagem) => {
    registerPage.verifyErrorMessage(mensagem);
});
