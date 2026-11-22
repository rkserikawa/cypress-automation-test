import { Faker, fakerPT_BR } from "@faker-js/faker";
import RegisterElements from "../elements/register-elements";


const registerElements = new RegisterElements();
const errorMessageFixture = require('../../fixtures/ui/error-messages-ui.json');

class RegisterPage {
    fillRequiredFields() {
        registerElements.firstNameInput().type(fakerPT_BR.person.firstName());
        registerElements.lastNameInput().type(fakerPT_BR.person.lastName());
        registerElements.emailInput().type(fakerPT_BR.internet.email());
        registerElements.address1Input().type(fakerPT_BR.location.streetAddress());
        registerElements.cityInput().type(fakerPT_BR.location.city());
        registerElements.countrySelect().select("Brazil");
        registerElements.regionStateSelect().select("Sao Paulo");
        registerElements.zipCodeInput().type(fakerPT_BR.location.zipCode());
        registerElements.loginNameInput().type(fakerPT_BR.internet.username());
        registerElements.passwordInput().type('123456');
        registerElements.passwordConfirmInput().type('123456');
        registerElements.subscribeNoRadio().click({force: true});
        registerElements.privacyPolicyCheckbox().click({force: true});
        registerElements.registerButton().click();
    }

    verifyFirstNameRequired() {
        registerElements.lastNameInput().type(fakerPT_BR.person.lastName());
        registerElements.emailInput().type(fakerPT_BR.internet.email());
        registerElements.address1Input().type(fakerPT_BR.location.streetAddress());
        registerElements.cityInput().type(fakerPT_BR.location.city());
        registerElements.countrySelect().select("Brazil");
        registerElements.regionStateSelect().select("Sao Paulo");
        registerElements.zipCodeInput().type(fakerPT_BR.location.zipCode());
        registerElements.loginNameInput().type(fakerPT_BR.internet.username());
        registerElements.passwordInput().type('123456');
        registerElements.passwordConfirmInput().type('123456');
        registerElements.subscribeNoRadio().click({force: true});
        registerElements.privacyPolicyCheckbox().click({force: true});
        registerElements.registerButton().click();
    }

    verifyLastNameRequired() {
        registerElements.firstNameInput().type(fakerPT_BR.person.firstName()); 
        registerElements.emailInput().type(fakerPT_BR.internet.email());
        registerElements.address1Input().type(fakerPT_BR.location.streetAddress());
        registerElements.cityInput().type(fakerPT_BR.location.city());
        registerElements.countrySelect().select("Brazil");
        registerElements.regionStateSelect().select("Sao Paulo");
        registerElements.zipCodeInput().type(fakerPT_BR.location.zipCode());
        registerElements.loginNameInput().type(fakerPT_BR.internet.username());
        registerElements.passwordInput().type('123456');
        registerElements.passwordConfirmInput().type('123456');
        registerElements.subscribeNoRadio().click({force: true});
        registerElements.privacyPolicyCheckbox().click({force: true});
        registerElements.registerButton().click();
    }

    verifyErrorMessage(errorMessage){
        registerElements.errorMessageText().should('exist');
        registerElements.errorMessageText().should('have.text',errorMessageFixture[errorMessage].message);
    }

    verifySucessMessage(){
        registerElements.sucessMessageText().should('exist');
        registerElements.sucessMessageText().contains('Your Account Has Been Created!');
    }


}

export default RegisterPage;