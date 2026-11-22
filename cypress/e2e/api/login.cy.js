const loginFixture = require('../../fixtures/api/login-api.json');

describe('Suite de Testes de API de Login /POST', () => {
    it('QALogin-01 - Efetuar login e verificar token de autorização', () => {
        cy.apiLogin(loginFixture.login_valido);
    });

    it('QALogin-02 - Efetuar login com email incorreto', () => {
        cy.env(['apiUrl']).then(({ apiUrl }) => {
            cy.request({
                method:'POST', 
                url:`${apiUrl}/auth/login`, 
                failOnStatusCode: false, 
                body: loginFixture.login_invalido_email_incorreto
            }).then((response) => {
                expect(response.status).to.eq(401);
                //Existe um problema na API de testes que informa informações sensíveis na resposta de erro 
            });
        });    
    });

    it('QALogin-03 - Efetuar login com senha incorreta', () => {
        cy.env(['apiUrl']).then(({ apiUrl }) => {    
            cy.request({
                method:'POST', 
                url:`${apiUrl}/auth/login`, 
                failOnStatusCode: false, 
                body: loginFixture.login_invalido_senha_incorreta
            }).then((response) => {
                expect(response.status).to.eq(401);
                //Existe um problema na API de testes que informa informações sensíveis na resposta de erro
            });
        });
    });


});
