/* global Given, Then, When */
import { Given, When, And, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../pageobjects/home-page";

const homePage = new HomePage();

Given('o usuario acesse a pagina principal da loja', () =>{
    homePage.accessStorePage();
    homePage.verifyHomePage();
});






