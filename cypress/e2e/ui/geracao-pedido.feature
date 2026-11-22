Feature: Efetuar login na loja online

Scenario: QAUI-07 - Gerar uma compra com um usuario logado
    Given que o usuario efetue o login com o perfil "login_valido"
    When o usuario gera um pedido com o produto "camiseta_casual"
    Then o pedido sera gerado com sucesso

Scenario: QAUI-08 - Gerar uma compra como visitante
    Given o usuario acesse a pagina principal da loja
    When o usuario gera um pedido com o produto como visitante "camiseta_casual"
    Then o pedido sera gerado com sucesso

Scenario: QAUI-09 - Efetuar compra como visitante com um endereco de entrega diferente da cobranca
    Given o usuario acesse a pagina principal da loja
    When o usuario gera um pedido com o produto como visitante com endereco de entrega diferente da cobranca "camiseta_casual"
    Then o pedido sera gerado com sucesso

Scenario: QAUI-10 - Efetuar compra sem concordar com a politica de retorno
    Given que o usuario efetue o login com o perfil "login_valido"
    When o usuario tenta gerar um pedido com o produto "camiseta_casual" sem confirmar politica de retorno
    Then sera apresentado ao usuario a mensagem de obrigatoriedade de concordar com a politica de retorno