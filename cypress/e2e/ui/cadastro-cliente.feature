Feature: Efetuar testes de cadastro de clientes

Background: Login
    Given que o usuario acesse a loja optando por efetuar o cadastro

Scenario: QAUI-04 - Cadastrar novo usuario
    When o usuario preenche somente os campos obrigatorios confirmando o registro
    Then o usuario tera seu cadastro completo com uma mensagem de sucesso

Scenario: QAUI-05 - Verificar obrigatoriedade do campo Primeiro Nome
    When o usuario preenche todos os campos obrigatorios menos Primeiro Nome
    Then o cadastro nao sera efetuado com a mensagem "firstNameError"

Scenario: QAUI-06 - Verificar obrigatoriedade do campo Sobrenome
    When o usuario preenche todos os campos obrigatorios menos Sobrenome
    Then o cadastro nao sera efetuado com a mensagem "lastNameError"

