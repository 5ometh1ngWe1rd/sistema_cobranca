# LinhaProdTask_v1
Sistema para englobar setores da empresa e suas linhas de produção 

# Linha Produção com Tasks
## Gestão de demandas e agenda

O painel também centraliza demandas empresariais, tarefas vinculadas a cada demanda e compromissos da agenda. As áreas de Demandas, Tarefas e Agenda ficam no menu lateral do sistema. Cadastros e consultas são vinculados à empresa ativa; tarefas e compromissos podem ser atribuídos a usuários da equipe. Demandas só podem ser concluídas depois que suas tarefas estiverem concluídas.

Esse módulo usa tabelas próprias (`demand`, `business_task` e `calendar_event`) e não altera as tarefas existentes de produção. Para aplicar a nova migração em desenvolvimento, execute `yarn prisma:dev`; em produção, use `yarn prisma:pro` após revisar e aprovar a migração.

## Objetivo
### Cobrir uma linha de produção de uma peça com varios estagios e operadores com sua tarefa para completar o projeto peça até o final da linha.
    Os operadores estão em estagios fixos da sua linha de produção. Eles podem ver as tarefas que foram atreladas para si, marcar como Fazendo e marcar como Feita. Depois de marcar como feita a tarefa daquele estagio é fechada e a peça continua para o proximo estágio da linha de produção. No proximo estagio da linha o projeto peça prossegue para a proxima tarefa daquela linha e setta seu status para Pendente, para que seu respectivo operador possa selecionar a tarefa e possa executar. Depois que a ultima tarefa da linha de produção for concluida, o projeto peça é sinalizado como concluido. 

    Cada linha de produção terá os seus estagios predefinidos, cadastrados no momento da criação do novo fluxo/linha de produção.

    No momento da criação do projeto peça, deve ser selecionado a qual linha de produção o projeto pertence. Quando a criação do novo projeto for concluido, as tarefas daquele projeto devem ser criadas com seu status em Não Iniciado.

    A linha de produção deve conter quais setores, em sequencia, fazem parte da sua linha.

    Cada setor terá seu responsavel. Cada Setor terá seus operadores, os quais vão poder receber as tarefas e executa-las.

Ordem de produção possui prioridade, essa prioridade é passada para todas as tarefas daquela ordem de produção. Se editada a prioridade de uma OP, a prioridade das suas Tarefas serão alteradas tambem. 
Na tela de operador, as tarefas são mostradas em ordem de maior prioridade para menor prioridade. 

### Papeis dos usuarios e suas respectivas atribuições
    O Operador pode ver as tarefas atribuidas a ele pelo seu supervisor. O operario pode adicionar comentarios na sua tarefa marcada como "Em Execução", pode marcar como concluida para que o projeto avançe de estagio.

    O Supervisor pode ver as tarefas atribuidas a ele pelo admin ou pelo seu supervisor. O supervisor pode ver todas as tarefas atribuidas para o estagio em que ele é responsavel. O supervisor pode ver o status das tarefas que os seus operarios estão trabalhando. O supervisor pode trocar as tarefas já atribuidas dos seus operarios. Os seus operarios são aqueles atribuidos ao estagio que o supervisor é responsavel.

    O Admin é o papel de gerencia geral do sistema. O admin pode ver o status de todas as tarefas de todos os estagios e a quem estão atribuidas. O admin pode criar novos projetos. O admin pode criar um novo estagio da linha de produção e atribuir responsavel. O admin pode gerenciar supervisores e operarios, tendo permissão de editar, bloquear, a todos os usuarios atualmente cadastrados na sua empresa. 



## Como rodar localmente

### Instale o NodeJs

Para rodar localmente primeiro deve-se instalar o [NodeJs](https://nodejs.org/en/download/package-manager).

### Instale o Yarn

Recomenda-se também a instalação do [Yarn](https://classic.yarnpkg.com/lang/en/docs/install/#windows-stable) para gerenciamento de dependências.

### Defina as variáveis de ambiente

1. Na raiz do projeto crie um arquivo chamado de `.env`.
2. Copie o conteudo do arquivo `.env.example` e cole no arquivo `.env` criado.
3. Modifique as variaveis de acordo com seu ambiente.

### Instale as dependências e rode localmente

Para instalar as dependências do projeto e rodar localmente o sistema digite em um terminal na raiz do projeto:

```
    yarn
    yarn db:up
    yarn prisma:dev
    yarn dev
```

Para popular o banco de dados com os seeds:

```
    yarn prisma:seed
```

## Build e execução em produção

### Pré-requisitos

- Node.js e Yarn instalados no servidor ou ambiente de build.
- Banco PostgreSQL acessível pela aplicação.
- Variáveis de ambiente de produção configuradas. Use valores próprios e mantenha segredos fora do repositório.

Configure pelo menos `NODE_ENV=production`, `DATABASE_URL`, `NEXTAUTH_URL` e `AUTH_SECRET` (ou `NEXTAUTH_SECRET`). Configure também as variáveis de e-mail e de provedores externos se esses recursos forem utilizados. Para desenvolvimento local, é possível copiar o arquivo de exemplo e editar os valores:

```powershell
Copy-Item .env.example .env
```

Não use em produção as credenciais de exemplo do `.env.example`. Em um servidor hospedado, prefira configurar as variáveis no gerenciador de ambiente da hospedagem em vez de manter um `.env` no diretório da aplicação.

### Testar a execução de produção localmente

Na raiz do projeto, instale as dependências e inicie o PostgreSQL local definido em `docker-compose.linhaprod.yml`:

```powershell
yarn install --frozen-lockfile
yarn db:up
```

O Compose publica o PostgreSQL na porta `5436`. Portanto, para esse banco local, configure `DATABASE_URL` com essa porta, por exemplo: `postgresql://prisma:prisma@localhost:5436/linhaprod`.

Em seguida, aplique as migrações de produção, gere o cliente Prisma, faça o build e inicie o servidor:

```powershell
yarn prisma:pro
yarn build
yarn start
```

O servidor fica ativo no terminal, normalmente em `http://localhost:3000`. `yarn prisma:pro` aplica as migrações existentes com `prisma migrate deploy` e gera o cliente Prisma; ele não cria o banco, não inicia o Docker e não executa seeds. O banco precisa estar acessível antes desse comando.

### Implantar em um servidor

Configure as variáveis de ambiente no servidor, instale as dependências e execute a migração e o build:

```powershell
yarn install --frozen-lockfile
yarn prisma:pro
yarn build
yarn start
```

Nesse cenário, `DATABASE_URL` deve apontar para o PostgreSQL de produção. Não execute `yarn db:up` a menos que a intenção seja iniciar o banco local definido pelo Compose. Execute `yarn prisma:seed` somente quando precisar inicializar dados e após revisar o efeito dos seeds no banco de destino.

### Arquivos, pastas e dados afetados

- `yarn install --frozen-lockfile` cria ou atualiza `node_modules/`; o lockfile existente é usado sem ser atualizado.
- O arquivo `.env`, caso criado para execução local, fica na raiz e é ignorado pelo Git. Não o publique nem inclua segredos em commits.
- `yarn build` cria `.next/`, com os arquivos compilados pelo Next.js. Essa pasta é ignorada pelo Git e pode ser recriada a cada build.
- `yarn prisma:pro` gera o cliente Prisma em `node_modules/` e aplica alterações de schema ao banco conforme as migrações existentes em `prisma/migrations/`; não deve editar os arquivos de migração.
- `yarn db:up` cria/inicia um contêiner e um volume Docker persistente, gerenciados pelo Docker. `yarn db:down` remove o contêiner, mas preserva o volume e os dados; não use `docker compose down -v` se precisar manter esses dados.

Para uma instalação limpa que exija dados iniciais, os seeds podem ser executados separadamente com `yarn prisma:seed`. Revise os scripts de seed antes de executá-los em um banco que contenha dados importantes.

## Testes

### Como rodar os testes localmente

Para rodar os testes localmente basta digitar em um terminal na raiz do projeto `yarn test`. Uma janela do Cypress se abrirá, nela selecione o tipo de testes que deseja rodar e posteriormente selecione o navegador (testado no Google Chrome).

## Documentação do Sistema

[Documentação]()
