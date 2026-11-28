const loginFixture = require("../../fixtures/api/login-api.json");

describe("Suite de Testes de API de Login /POST", () => {
  it("QALogin-01 - Efetuar login e verificar token de autorização", () => {
    cy.apiLogin('email_api','senha_api');
  });

  it("QALogin-02 - Efetuar login com email incorreto", () => {
    cy.env(["apiUrl","senha"]).then((env) => {
      cy.request({
        method: "POST",
        url: `${env.apiUrl}/auth/login`,
        failOnStatusCode: false,
        body: {
            "email": "teste@teste.io",
            "password": `${env.senha}`
        }
      }).then((response) => {
        expect(response.status).to.eq(401);
        //Existe um problema na API de testes que informa informações sensíveis na resposta de erro
      });
    });
  });

  it("QALogin-03 - Efetuar login com senha incorreta", () => {
    cy.env(["apiUrl","email_api"]).then(({apiUrl, email_api}) => {
      cy.request({
        method: "POST",
        url: `${apiUrl}/auth/login`,
        failOnStatusCode: false,
        body: {
            "email": email_api,
            "password": "asdasdqwqsad"
        },
      }).then((response) => {
        expect(response.status).to.eq(401);
        //Existe um problema na API de testes que informa informações sensíveis na resposta de erro
      });
    });
  });
});
