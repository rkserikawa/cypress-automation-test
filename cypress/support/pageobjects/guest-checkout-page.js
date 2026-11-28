import { fakerPT_BR } from "@faker-js/faker";
import GuestCheckoutElements from "../elements/guest-checkout-elements";

const guestCheckoutElements = new GuestCheckoutElements();
const errorMessageFixture = require("../../fixtures/ui/error-messages-ui.json");

class GuestCheckoutPage {
  guestCheckoutFillUserData() {
    guestCheckoutElements.firstNameInput().type(fakerPT_BR.person.firstName());
    guestCheckoutElements.lastNameInput().type(fakerPT_BR.person.lastName());
    guestCheckoutElements.emailInput().type(fakerPT_BR.internet.email());
    guestCheckoutElements
      .address1Input()
      .type(fakerPT_BR.location.streetAddress());
    guestCheckoutElements.cityInput().type(fakerPT_BR.location.city());
    guestCheckoutElements.countrySelect().select("Brazil");
    guestCheckoutElements.regionStateSelect().select("Sao Paulo");
    guestCheckoutElements.zipCodeInput().type(fakerPT_BR.location.zipCode());
  }

  guestCheckoutFillShippingAddress() {
    guestCheckoutElements
      .separateShippingAddressCheckbox()
      .click({ force: true });
    guestCheckoutElements
      .firstNameShippingInput()
      .type(fakerPT_BR.person.firstName());
    guestCheckoutElements
      .lastNameShippingInput()
      .type(fakerPT_BR.person.lastName());
    guestCheckoutElements
      .address1ShippingInput()
      .type(fakerPT_BR.location.streetAddress());
    guestCheckoutElements.cityShippingInput().type(fakerPT_BR.location.city());
    guestCheckoutElements.countryShippingSelect().select("Brazil");
    guestCheckoutElements.regionStateShippingSelect().select("Sao Paulo");
    guestCheckoutElements
      .zipCodeShippingInput()
      .type(fakerPT_BR.location.zipCode());
  }

  clickGuestCheckoutContinue() {
    guestCheckoutElements.continueButton().click();
  }

  verifyErrorMessage(errorMessage) {
    guestCheckoutElements.errorMessageText().should("exist");
    guestCheckoutElements
      .errorMessageText()
      .should("have.text", errorMessageFixture[errorMessage].message);
  }

  verifySucessMessage() {
    guestCheckoutElements.sucessMessageText().should("exist");
    guestCheckoutElements
      .sucessMessageText()
      .contains("Your Account Has Been Created!");
  }
}

export default GuestCheckoutPage;
