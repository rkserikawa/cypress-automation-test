# cypress-automation-test

## Resumo
Projeto de automação de testes e2e e API's com integração a um CI/CD configurado para gerar relatórios de execução no Cypress Cloud e mochawesome-reporter.

## Planejamento, execução do projeto

### Framework e Linguagem
Framework escolhido Cypress utilizando a linguagem Javascript, a razão para a utilização destas ferramentas seria a familiaridade para o desenvolvimento dos testes automatizados no menor tempo possível.

### Automação UI
Para UI a estrutura dos testes foi baseada em POM (Page Object Model), aonde separo por páginas únicas com metodos de testes em ações que o usuário final executa em uma jornada E2E. 
Para facilitação do entendimento dos testes por qualquer pessoa da equipe estou utilizando Cucumber em conjunto ao cypress.io aonde é possível receber as regras de aceite, cenários de execução em uma linguagem sem termos técnicos de automação de testes convertendo para passos de execução acoplando com POM, diminuindo a repetição de código, melhorando a velocidade da manutenção do código. 
Validações estão sendo executadas com mensagens personalizadas para que qualquer pessoa consiga entender o erro apresentado no relatório de execução de testes além dos códigos apresentados.

### Casos de teste UI
URL Testada: https://automationteststore.com 
Casos de teste caminho feliz: validação de login, geração do pedido de venda logado, geração do pedido de venda como visitante, criação de novo usuário. 
Com os casos negativos, login inválido, senha inválida, tentativa de venda sem aprovar précondições da geração do pedido, campos obrigatórios na criação de um novo usuário.

### Problemas de Ambiente UI
Como o site testado https://automationteststore.com é uma página de estudo e testes de automação de testes, quando o fluxo de execução está muito alto, problemas com lentidão, erros internos de conexão ao servidor são encontrados durante a execução dos testes

### Automação API
Api utilizada para testes de autenticação: https://api.qaautomationlabs.com/v1/auth/login
Api utilizada para testes de produtos: https://api.qaautomationlabs.com/v1/products
Para API estou utilizando Cypress para validação de Schemas para testes de contrato de API de produto, validando campos obrigatórios, valores dos campos, conteúdo permitido, respostas para cada tipo de utilização: 200, 201, 404, 422. Dividos por suites de teste pelo tipo de execução da API, GET, POST, PUT, DELETE.
Fixures foram separadas para cada ação GET, POST e DELETE. Não gerando ruído entre os testes gerando problemas na validação dos casos.

### Problemas de Ambiente API
Como o site testado  https://api.qaautomationlabs.com é uma página de estudo e testes de automação de testes, quando o fluxo de execução está muito alto, problemas com lentidão, erros internos de conexão ao servidor são encontrados durante a execução dos testes

### CI/CD
Utilizei como base github actions com integração ao cypress cloud para dashboard e informações de execução. Utilizando um container com a configuração do cypress e browsers para execução dos testes. O gatilho para execução dos testes no momento é a etapa de push para o repositório executando automaticamente a subida do embiente, instalação das ferramentas e execução dos testes
ESlint foi instalado e está sendo utilizado como um dos quality gates para execução dos testes antes da execução do cypress.

### Configuração de ambientes e secrets
Para os testes locais foi instalado o plugin dotenv que sintetiza as informações de ambiente e informações sigilosas em um arquivo que está dentro do gitignore para não ser subida para o repositório. A configuração do cypress verifica a existência do arquivo ".env" pega as informações adiciona em variáveis de ambiente que serão utilizadas pelo cy.env() com a nova atualização do cypress. 
Para CI/CD as secrets ficam no repositório criptografadas e utilizadas somente na criação do ambiente execução e eliminação do ambiente após execução somente mantendo as evidências no Cypress Cloud e artefatos como imagens de erro que são uploudadas para o servidor.
Faker foi utilizado para geração de novos usuários, validações para que nenhum dado sigiloso seja utilizado nos testes de cadastro.


## Arquitetura de Pastas
```
├───.github
│   └───workflows                       -- Pasta aonde os workflows de Integração Contínua são armazenados para execução no GitHub Actions
├───cypress                             -- Pasta de instalação do Cypress
│   ├───e2e                             -- Pasta que contem os testes de e2e
│   │   ├───api                         -- Pasta que contem os testes de API automatizados
│   │   └───ui                          -- Pasta que contem os testes e2e com foco em funcionalidades front end em Cucumber
│   ├───fixtures                        -- Pasta que contem massa de testes e dados fixos que podem ser compartilhados pelo projeto inteiro
│   │   ├───api                         -- Pasta que contem massa de testes de API    
│   │   └───ui                          -- Pasta que contem massa de testes e2e    
│   ├───plugins                         -- Pasta que possui os plugins utilizados pelo cypress
│   ├───reports                         -- Pasta em que os reports que são gerados automaticamente após a execução headless
│   │   ├───assets                      -- Pasta que contém informações que alimentam o report HTML
│   │   └───html                        -- Pasta que contém o relatório de execução HTML para compartilhamento
│   ├───schemas                         -- Pasta que contém esquemas de validação de contratos de API's
│   ├───screenshots                     -- Pasta que contém screenshots das execuções passadas
│   └───support                         -- Pasta de suporte dos casos de testes
│       ├───elements                    -- Pasta que contém elementos das páginas que estão sendo testadas
│       ├───pageobjects                 -- Pasta que contém os page objects
│       └───step_definitions            -- Pasta que contém os passos para execução no modelo cucumber
```

## Dependencias e versões

        "@badeball/cypress-cucumber-preprocessor": "^28.0.1",
        "@bahmutov/cypress-esbuild-preprocessor": "^2.2.8",
        "@eslint/js": "^10.0.1",
        "@faker-js/faker": "^10.6.0",
        "ajv": "^8.20.0",
        "cypress": "^16.4.0",
        "cypress-cucumber-preprocessor": "^4.3.1",
        "cypress-mochawesome-reporter": "^5.0.0",
        "cypress-on-fix": "^1.1.0",
        "cypress-wait-until": "^3.0.2",
        "dotenv": "^18.0.10",
        "eslint": "^10.16.0",
        "eslint-config-prettier": "^10.1.9",
        "eslint-plugin-cypress": "^7.2.0",
        "globals": "^17.14.0",
        "install": "^0.13.0",
        "mochawesome": "^8.1.1",
        "mochawesome-merge": "^5.1.1",
        "mochawesome-report-generator": "^6.3.2",
        "prettier": "^3.10.1",

## Instalação

Pré requisitos:
- Possuir Node.js instalado
- Possuir um dos três browsers que o cypress suporta atualmente: Chrome, Mozila Firefox, Edge

Passos da instalação:
- Copiar ou clonar projeto para máquina local
- Acessar cmd ou bash disponível para uso
- Acessar a pasta do projeto 
- Executar o comando `npm install`

## Execução

- Acessar o cmd ou bash de preferência
- Acessar a pasta do projeto
- Executar o comando `npm run test`
- Os testes serão executados automaticamente gerando um relatório na pasta reports/html
- Para validação CI/CD verificar o link disponibilizado pelo GitHub Actions após execução, acessando o Cypress Cloud

- Exemplo de execução cypress cloud: https://cloud.cypress.io/projects/5ohi8g/runs/3/overview?roarHideRunsWithDiffGroupsAndTags=1
