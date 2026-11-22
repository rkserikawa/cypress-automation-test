# cypress-automation-test
Projeto de automação de testes e2e e API's com integração a um CI/CD configurado para gerar relatórios de execução no Cypress Cloud e mochawesome-reporter.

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
    "@faker-js/faker": "^10.6.0",
    "ajv": "^8.20.0",
    "cypress": "^16.3.0",
    "cypress-cucumber-preprocessor": "^4.3.1",
    "cypress-mochawesome-reporter": "^5.0.0",
    "cypress-on-fix": "^1.1.0",
    "install": "^0.13.0",
    "mochawesome": "^8.1.1",
    "mochawesome-merge": "^5.1.1",
    "mochawesome-report-generator": "^6.3.2"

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
- Executar o comando `npx cypress run`
- Os testes serão executados automaticamente gerando um relatório na pasta reports/html
- Para validação CI/CD verificar o link disponibilizado pelo GitHub Actions após execução, acessando o Cypress Cloud

- Exemplo de execução cypress cloud: https://cloud.cypress.io/projects/5ohi8g/runs/3/overview?roarHideRunsWithDiffGroupsAndTags=1
