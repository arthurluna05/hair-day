Aplicação completa para gerenciamento de agendamentos de uma barbearia, desenvolvida para estudos de JavaScript, Node.js, manipulação de APIs e DOM.
O projeto permite cadastrar horários, listar os agendamentos do dia e cancelar atendimentos diretamente da interface.

🚀 Tecnologias utilizadas

JavaScript (ESModules)

Node.js

JSON Server (Criação de API fake)

HTML + CSS

Webpack

Fetch API

Modularização com ES Modules

🧠 Funcionalidades

Cadastro de novos agendamentos

Visualização dos horários por período (manhã, tarde, noite)

Cancelamento de horários com confirmação

Atualização dinâmica da interface (sem recarregar a página)

API local para leitura, criação e exclusão de agendamentos

📦 Como rodar o projeto
1. Instale as dependências
npm install

2. Inicie a API fake (JSON Server)
npm run server


A API vai rodar em:

http://localhost:3333/schedules

3. Inicie o projeto web (Webpack Dev Server)
npm run dev


A aplicação abrirá automaticamente no navegador.

📁 Estrutura do projeto
src/
├── modules/
│   └── form/
├── schedules/
│   ├── load.js
│   ├── show.js
│   └── cancel.js
├── services/
│   ├── schedule-new.js
│   ├── schedule-cancel.js
│   ├── schedule-fetch-by-day.js
│   └── api-config.js
└── main.js

⚙️ API (JSON Server)
Rotas disponíveis
Método	Rota	Descrição
GET	/schedules	Lista todos os agendamentos
POST	/schedules	Cria um novo agendamento
DELETE	/schedules/:id	Remove um agendamento

Os IDs são strings para evitar problemas de comparação e remoção.

📝 Como funciona o cancelamento de agendamentos

Ao clicar no ícone de cancelar:

O sistema pega o data-id da <li>

Confirma com o usuário

Envia uma requisição DELETE para
/schedules/{id}

Atualiza a lista chamando schedulesDay()

📚 Objetivo do projeto

Esse projeto foi desenvolvido como prática de:

Consumo de API

Manipulação de DOM

Modularização com ES Modules

Estruturação de serviços

Programação assíncrona (async/await)

Organização de projeto real

💈 Hair Day

Uma aplicação simples, moderna e focada em aprender conceitos fundamentais de JS na prática — criando um sistema útil que poderia facilmente virar um produto real.
