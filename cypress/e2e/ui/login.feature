Feature: Efetuar login na loja online

Background: Login
    Given o usuario acesse a pagina principal da loja

@login @caminhofeliz
Scenario: QAUI-01 - Efetuar login
    When o usuario acessa a pagina de registro de login efetuando um login valido
    Then o usuario sera logado a loja apresentando o nome "login_valido" no dashboard do usuario

@login @cenarionegativo
Scenario: QAUI-02 - Efetuar login - Login Invalido
    When o usuario acessa a pagina de registro login efetuando o login invalido com o perfil "login_invalido_email_incorreto"
    Then o login nao sera efetuado com uma mensagem informando que o email ou a senha estao incorretos

@login @cenarionegativo
Scenario: QAUI-03 - Efetuar login - Senha Invalida
    When o usuario acessa a pagina de registro login efetuando o login invalido com o perfil "login_invalido_senha_incorreta"
    Then o login nao sera efetuado com uma mensagem informando que o email ou a senha estao incorretos