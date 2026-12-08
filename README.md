# 📚 Booktown

A Booktown é uma aplicação web desenvolvida para o gerenciamento de uma livraria, permitindo a administração do catálogo de livros, o gerenciamento de clientes, o controle de estoque, o registro de vendas e a realização de compras.

O projeto foi desenvolvido como trabalho prático de implementação da disciplina de Banco de Dados I, com o objetivo de aplicar os conhecimentos adquiridos sobre modelagem relacional, implementação de bancos de dados e manipulação de dados por meio da linguagem SQL.

A aplicação possui integração com um banco de dados PostgreSQL hospedado na plataforma Neon, utilizando consultas SQL diretamente no backend, sem a utilização de um ORM.

---

## 📑 Sumário

- Sobre o projeto
- Funcionalidades
- Tecnologias utilizadas
- Banco de dados
- Estrutura do projeto
- Pré-requisitos
- Configuração do banco de dados no Neon
- Configuração e execução da aplicação
- Credenciais de demonstração
- Operações SQL
- Roteiro de testes
- Compilação da aplicação
- Possíveis problemas e soluções
- Considerações finais

---

## 📖 Sobre o projeto

A Booktown simula o funcionamento de uma livraria por meio de uma aplicação web integrada a um banco de dados relacional.

O sistema possui dois perfis de acesso: funcionário e cliente. Cada perfil apresenta funcionalidades específicas, de acordo com suas responsabilidades dentro da aplicação.

Os funcionários são responsáveis pelo gerenciamento dos livros e clientes cadastrados, além do acompanhamento das vendas realizadas. Os clientes, por sua vez, podem consultar o catálogo, realizar compras e acompanhar seu histórico de compras.

Todas as operações de consulta, cadastro, atualização e exclusão de dados são realizadas por meio de instruções SQL executadas diretamente no banco de dados PostgreSQL.

---

## ✨ Funcionalidades

### Perfil de funcionário

- Visualização do painel administrativo;
- Consulta dos indicadores gerais da livraria;
- Visualização do catálogo de livros;
- Pesquisa de livros por título ou autor;
- Filtragem de livros por categoria;
- Cadastro de novos livros;
- Edição das informações dos livros;
- Atualização de preços e quantidades em estoque;
- Exclusão de livros sem vendas vinculadas;
- Consulta dos clientes cadastrados;
- Cadastro de novos clientes;
- Edição das informações dos clientes;
- Exclusão de clientes sem vendas vinculadas;
- Consulta do histórico geral de vendas;
- Atualização dos próprios dados pessoais.

### Perfil de cliente

- Visualização do catálogo de livros;
- Pesquisa de livros por título ou autor;
- Filtragem de livros por categoria;
- Visualização das informações detalhadas dos livros;
- Realização de compras;
- Consulta do próprio histórico de compras;
- Atualização dos próprios dados pessoais.

### Regras de negócio

- Apenas funcionários podem gerenciar livros e clientes.
- Apenas clientes podem realizar compras.
- Cada compra corresponde à aquisição de um exemplar de um livro.
- A realização de uma compra depende da disponibilidade do livro em estoque.
- Após uma compra, a quantidade disponível em estoque é atualizada automaticamente.
- O preço registrado na venda corresponde ao valor do livro no momento da compra.
- Livros e clientes que possuem vendas vinculadas não podem ser excluídos.
- Cada cliente pode visualizar apenas o seu próprio histórico de compras.

---

## 🛠️ Tecnologias utilizadas

| Tecnologia         | Finalidade                                                                    |
| ------------------ | ----------------------------------------------------------------------------- |
| Next.js 16         | Framework utilizado no desenvolvimento da aplicação e do backend.             |
| React 19           | Desenvolvimento das interfaces e componentes.                                 |
| TypeScript 5       | Linguagem utilizada na implementação da aplicação.                            |
| Tailwind CSS 4     | Estilização das interfaces.                                                   |
| Node.js            | Ambiente de execução JavaScript.                                              |
| npm                | Gerenciamento das dependências do projeto.                                    |
| PostgreSQL         | Sistema gerenciador de banco de dados relacional.                             |
| Neon               | Plataforma de hospedagem do banco de dados PostgreSQL.                        |
| node-postgres (pg) | Biblioteca responsável pela comunicação entre a aplicação e o banco de dados. |
| Lucide React       | Biblioteca de ícones utilizada nas interfaces.                                |
| SQL                | Linguagem utilizada na definição e manipulação dos dados.                     |

O projeto não utiliza um ORM (Object-Relational Mapping). As instruções SQL são escritas diretamente no código do backend, permitindo a aplicação prática dos conceitos estudados na disciplina de Banco de Dados I.

---

## 🗄️ Banco de dados

O banco de dados da Booktown foi desenvolvido utilizando o modelo relacional e implementado no PostgreSQL.

Sua estrutura é composta por sete tabelas:

| Tabela          | Descrição                                                    |
| --------------- | ------------------------------------------------------------ |
| USUARIO         | Armazena os dados pessoais dos usuários do sistema.          |
| CLIENTE         | Armazena as informações específicas dos clientes.            |
| FUNCIONARIO     | Armazena as informações específicas dos funcionários.        |
| LIVRO           | Armazena as informações dos livros disponíveis na livraria.  |
| CATEGORIA       | Armazena as categorias literárias.                           |
| LIVRO_CATEGORIA | Representa o relacionamento entre livros e categorias.       |
| VENDA           | Armazena os registros das compras realizadas pelos clientes. |

O modelo utiliza chaves primárias, chaves estrangeiras e restrições de integridade para garantir a consistência dos dados armazenados.

A tabela LIVRO_CATEGORIA representa um relacionamento muitos-para-muitos, permitindo que um livro esteja associado a diferentes categorias e que uma categoria esteja associada a diferentes livros.

As tabelas CLIENTE e FUNCIONARIO representam especializações da entidade USUARIO, permitindo o compartilhamento dos dados pessoais e a diferenciação dos perfis de acesso.

### Scripts SQL

Todos os arquivos SQL utilizados no projeto estão centralizados na pasta `sql/`, localizada na raiz do repositório.

| Arquivo                                      | Descrição                                                                                                                 |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| [01_ddl.sql](./sql/01_ddl.sql)               | Contém as instruções de criação das tabelas, chaves primárias, chaves estrangeiras e restrições do banco de dados.        |
| [02_povoamento.sql](./sql/02_povoamento.sql) | Contém as instruções responsáveis pela inserção dos dados iniciais utilizados para demonstração e testes.                 |
| [03_dml.sql](./sql/03_dml.sql)               | Contém todas as consultas e operações SQL utilizadas pela aplicação, organizadas e comentadas para facilitar sua análise. |

Os arquivos `01_ddl.sql` e `02_povoamento.sql` devem ser executados durante a configuração inicial do banco de dados.

O arquivo `03_dml.sql` possui finalidade documental e foi disponibilizado para facilitar a consulta e a avaliação das instruções SQL implementadas no projeto. Não é necessário executá-lo para inicializar a aplicação.

---

## 📁 Estrutura do projeto

```text
booktown/
├── app/
│   ├── api/
│   │   └── [action]/
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   └── db.ts
├── public/
├── sql/
│   ├── 01_ddl.sql
│   ├── 02_povoamento.sql
│   └── 03_dml.sql
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

### Principais arquivos e diretórios

- `app/`: contém as interfaces, estilos e rotas da aplicação.
- `app/api/[action]/route.ts`: contém as operações do backend, incluindo as regras de negócio e as instruções SQL executadas no banco de dados.
- `app/page.tsx`: contém as interfaces e funcionalidades do frontend.
- `app/globals.css`: contém os estilos globais da aplicação.
- `app/layout.tsx`: define a estrutura geral da aplicação.
- `lib/db.ts`: responsável pela configuração da conexão com o PostgreSQL e pelo gerenciamento das transações.
- `public/`: diretório destinado aos arquivos estáticos.
- `sql/`: contém os scripts de criação, povoamento e documentação das operações SQL.
- `.env.example`: arquivo de exemplo para configuração das variáveis de ambiente.
- `.gitignore`: define os arquivos e diretórios que não devem ser versionados.
- `package.json`: contém as dependências e os comandos de execução do projeto.
- `package-lock.json`: registra as versões das dependências instaladas pelo npm.
- `README.md`: documentação geral e manual de execução do projeto.

---

## 📋 Pré-requisitos

Antes de executar a aplicação, é necessário possuir as seguintes ferramentas:

- Node.js, preferencialmente na versão 22 LTS ou superior;
- npm, instalado juntamente com o Node.js;
- Git, caso seja utilizado o comando de clonagem do repositório;
- Uma conta na plataforma Neon;
- Um editor de código, como o Visual Studio Code;
- Um navegador web;
- Conexão com a internet.

### Links para instalação

- Node.js: https://nodejs.org/
- Git: https://git-scm.com/
- Visual Studio Code: https://code.visualstudio.com/
- Neon: https://neon.tech/

### Verificação das versões instaladas

Abra o terminal do computador e execute o seguinte comando para verificar a versão do Node.js:

```bash
node -v
```

Em seguida, verifique a versão do npm:

```bash
npm -v
```

As versões utilizadas durante a execução do projeto no ambiente de desenvolvimento foram:

```text
Node.js: v22.23.1
npm: 10.9.8
```

Não é necessário possuir exatamente as mesmas versões, desde que sejam compatíveis com as dependências do projeto.

Caso seja utilizado o Git para obter o código-fonte, sua instalação pode ser verificada por meio do comando:

```bash
git --version
```

Caso algum dos comandos não seja reconhecido, é necessário instalar a ferramenta correspondente antes de prosseguir.

Não é necessário instalar o PostgreSQL localmente, pois o banco de dados será hospedado na plataforma Neon.

---

## ☁️ Configuração do banco de dados no Neon

A Booktown utiliza o Neon, uma plataforma de hospedagem de bancos de dados PostgreSQL em nuvem.

Para executar o projeto, é necessário criar e configurar um banco de dados seguindo as etapas abaixo.

### 1. Criar uma conta no Neon

Acesse:

https://neon.tech/

Realize o cadastro na plataforma ou entre utilizando uma conta existente.

Após realizar o login, será exibido o painel de gerenciamento dos projetos.

### 2. Criar um novo projeto

No painel do Neon, selecione a opção de criação de um novo projeto, geralmente identificada como `New Project` ou `Create Project`.

Configure o projeto utilizando as seguintes informações:

| Configuração    | Valor sugerido |
| --------------- | -------------- |
| Project name    | booktown       |
| Database name   | booktown       |
| Branch          | production     |
| Database engine | PostgreSQL     |

A região de hospedagem pode ser escolhida de acordo com a disponibilidade e a preferência do usuário.

As demais configurações podem permanecer com os valores padrão disponibilizados pela plataforma.

Após preencher as informações, confirme a criação do projeto.

Caso a plataforma crie inicialmente um banco de dados com outro nome, é possível criar um banco chamado `booktown` na seção de gerenciamento de bancos de dados ou utilizar o banco existente, desde que ele esteja vazio e seja selecionado corretamente durante as próximas etapas.

### 3. Acessar o SQL Editor

Após a criação do projeto:

1. Acesse o painel do projeto `booktown`.
2. Localize a opção `SQL Editor` no menu lateral.
3. Selecione a branch correspondente ao ambiente criado.
4. Selecione o banco de dados `booktown` ou o banco escolhido na etapa anterior.

O SQL Editor será utilizado para executar os scripts responsáveis pela criação e pelo povoamento do banco de dados.

### 4. Executar o script DDL

Na pasta `sql/` do projeto, localize o arquivo:

```text
sql/01_ddl.sql
```

Abra o arquivo e copie todo o seu conteúdo.

Em seguida:

1. Cole o conteúdo no SQL Editor do Neon.
2. Verifique se o banco de dados selecionado está correto.
3. Clique no botão `Run` para executar as instruções.
4. Aguarde a conclusão da execução.

Esse script é responsável pela criação das sete tabelas do banco de dados, incluindo suas chaves primárias, chaves estrangeiras e restrições de integridade.

Ao finalizar, verifique se todas as instruções foram executadas sem erros.

### 5. Executar o script de povoamento

Após a criação das tabelas, localize o arquivo:

```text
sql/02_povoamento.sql
```

Abra o arquivo e copie todo o seu conteúdo.

Retorne ao SQL Editor do Neon e siga os seguintes passos:

1. Remova o conteúdo da consulta anterior ou abra uma nova consulta.
2. Cole o conteúdo do script de povoamento.
3. Clique no botão `Run`.
4. Aguarde a conclusão da execução.

Esse script insere os dados iniciais utilizados na demonstração da aplicação, incluindo usuários, clientes, funcionários, livros, categorias e vendas.

Os scripts de criação e povoamento devem ser executados apenas uma vez em um banco de dados vazio.

### 6. Verificar a criação das tabelas

Para verificar se as tabelas foram criadas corretamente, execute a seguinte consulta no SQL Editor:

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE'
ORDER BY table_name;
```

Em um banco de dados dedicado exclusivamente à Booktown, o resultado esperado é:

```text
categoria
cliente
funcionario
livro
livro_categoria
usuario
venda
```

### 7. Verificar o povoamento do banco de dados

Para verificar se os dados iniciais foram inseridos corretamente, execute a seguinte consulta:

```sql
SELECT 'usuario' AS tabela, COUNT(*) AS quantidade
FROM usuario

UNION ALL

SELECT 'cliente', COUNT(*)
FROM cliente

UNION ALL

SELECT 'funcionario', COUNT(*)
FROM funcionario

UNION ALL

SELECT 'livro', COUNT(*)
FROM livro

UNION ALL

SELECT 'categoria', COUNT(*)
FROM categoria

UNION ALL

SELECT 'livro_categoria', COUNT(*)
FROM livro_categoria

UNION ALL

SELECT 'venda', COUNT(*)
FROM venda;
```

Após a execução do script de povoamento, são esperados os seguintes resultados:

| Tabela          | Quantidade inicial de registros |
| --------------- | ------------------------------: |
| USUARIO         |                               8 |
| CLIENTE         |                               5 |
| FUNCIONARIO     |                               3 |
| LIVRO           |                              10 |
| CATEGORIA       |                               6 |
| LIVRO_CATEGORIA |                              15 |
| VENDA           |                               8 |

Também é possível verificar os livros cadastrados por meio da seguinte consulta:

```sql
SELECT id, titulo, autor, preco, estoque
FROM livro
ORDER BY id;
```

Essas verificações permitem confirmar que o banco de dados está preparado para receber as operações realizadas pela aplicação.

### 8. Obter a URL de conexão

Após configurar o banco de dados, retorne ao painel principal do projeto no Neon.

1. Localize o botão `Connect`.
2. Selecione a branch utilizada anteriormente.
3. Selecione o banco de dados configurado.
4. Selecione a role responsável pelo acesso ao banco.
5. Localize a opção `Connection string`.
6. Copie a URL de conexão disponibilizada pela plataforma.

A URL possui uma estrutura semelhante à seguinte:

```text
postgresql://USUARIO:SENHA@HOST/BOOKTOWN?sslmode=require
```

O exemplo acima é meramente ilustrativo. A URL utilizada na aplicação deve ser copiada diretamente do Neon.

Essa URL contém as credenciais necessárias para que a aplicação consiga estabelecer uma conexão com o PostgreSQL.

Por questões de segurança, ela não deve ser compartilhada publicamente ou disponibilizada no repositório do GitHub.

---

## 🚀 Configuração e execução da aplicação

Após configurar o banco de dados no Neon, siga as etapas abaixo para executar a Booktown localmente.

### 1. Obter o código-fonte

O código-fonte pode ser obtido por meio da clonagem do repositório ou pelo download dos arquivos em formato ZIP.

#### Opção A — Clonar o repositório

No GitHub, acesse a página do repositório da Booktown, clique no botão `Code` e copie a URL HTTPS.

Abra o terminal e execute:

```bash
git clone URL_DO_REPOSITORIO
```

Substitua `URL_DO_REPOSITORIO` pela URL copiada.

Em seguida, acesse o diretório do projeto:

```bash
cd booktown
```

Caso o repositório tenha outro nome, utilize o nome correspondente ao diretório criado.

#### Opção B — Baixar o arquivo ZIP

1. Acesse o repositório da Booktown no GitHub.
2. Clique no botão `Code`.
3. Selecione a opção `Download ZIP`.
4. Aguarde a conclusão do download.
5. Extraia o conteúdo do arquivo ZIP.
6. Abra a pasta extraída no Visual Studio Code.

### 2. Abrir o projeto no Visual Studio Code

Abra o Visual Studio Code e selecione:

```text
File > Open Folder
```

Selecione a pasta que contém os arquivos do projeto.

Em seguida, abra um novo terminal integrado por meio da opção:

```text
Terminal > New Terminal
```

Certifique-se de que o terminal está localizado na raiz do projeto, ou seja, no diretório que contém o arquivo `package.json`.

### 3. Instalar as dependências

Na raiz do projeto, execute:

```bash
npm install
```

Esse comando realiza a instalação das dependências necessárias para o funcionamento da aplicação, incluindo Next.js, React, TypeScript, Tailwind CSS e a biblioteca de comunicação com o PostgreSQL.

Após a instalação, será criado o diretório `node_modules/`, que contém as dependências utilizadas pelo projeto.

Durante esse processo, o npm poderá apresentar avisos informativos sobre atualizações disponíveis ou financiamento de pacotes. Esses avisos não representam necessariamente erros de instalação.

Aguarde a conclusão do comando antes de prosseguir.

### 4. Configurar as variáveis de ambiente

Na raiz do projeto, localize o arquivo:

```text
.env.example
```

Esse arquivo contém um exemplo da variável de ambiente necessária para estabelecer a conexão com o banco de dados.

Crie uma cópia desse arquivo com o nome `.env.local`.

#### macOS ou Linux

```bash
cp .env.example .env.local
```

#### Windows — PowerShell

```powershell
Copy-Item .env.example .env.local
```

Também é possível criar o arquivo `.env.local` manualmente pelo Visual Studio Code.

Abra o arquivo `.env.local` e configure a variável `DATABASE_URL`:

```env
DATABASE_URL="COLE_AQUI_A_URL_DE_CONEXAO_DO_NEON"
```

Substitua o valor de exemplo pela URL de conexão obtida anteriormente no painel do Neon.

Salve o arquivo antes de prosseguir.

> **Atenção:** o arquivo `.env.local` contém informações sensíveis de acesso ao banco de dados. Ele não deve ser enviado ao GitHub ou compartilhado publicamente. O projeto utiliza o arquivo `.gitignore` para impedir seu versionamento.

### 5. Executar a aplicação

Após instalar as dependências e configurar as variáveis de ambiente, execute:

```bash
npm run dev
```

Esse comando inicia o servidor de desenvolvimento do Next.js.

Aguarde até que o terminal informe que a aplicação está pronta para ser acessada.

A saída apresentada será semelhante à seguinte:

```text
▲ Next.js

- Local: http://localhost:3000
- Environments: .env.local

✓ Starting...
✓ Ready
```

### 6. Acessar a aplicação

Abra um navegador web e acesse:

http://localhost:3000

A tela inicial de login da Booktown será apresentada.

Caso a porta 3000 esteja sendo utilizada por outra aplicação, o Next.js poderá disponibilizar outro endereço. Nesse caso, utilize o endereço informado no terminal.

O terminal deverá permanecer aberto durante a utilização do sistema.

### 7. Encerrar a aplicação

Para encerrar o servidor de desenvolvimento, retorne ao terminal em que a aplicação está sendo executada e pressione:

```text
Ctrl + C
```

Para executar novamente a aplicação, basta utilizar:

```bash
npm run dev
```

Não é necessário reinstalar as dependências ou executar novamente os scripts de criação e povoamento do banco de dados a cada inicialização.

---

## 🔑 Credenciais de demonstração

O script de povoamento disponibiliza usuários previamente cadastrados para facilitar a demonstração e os testes da aplicação.

O acesso ao sistema pode ser realizado utilizando o e-mail ou o número de celular de um usuário cadastrado.

### Funcionários

| Nome             | E-mail              | Celular     | Cargo    |
| ---------------- | ------------------- | ----------- | -------- |
| Camila Rodrigues | camila@example.com  | 85990000006 | Vendedor |
| Rafael Ferreira  | rafael@example.com  | 85990000007 | Vendedor |
| Mariana Souza    | mariana@example.com | 85990000008 | Gerente  |

### Clientes

| Nome                 | E-mail              | Celular     |
| -------------------- | ------------------- | ----------- |
| Ana Beatriz Silva    | ana@example.com     | 85990000001 |
| Maria Oliveira       | maria@example.com   | 85990000002 |
| Pedro Henrique Costa | pedro@example.com   | 85990000003 |
| Juliana Santos       | juliana@example.com | 85990000004 |
| Lucas Almeida        | lucas@example.com   | 85990000005 |

### Acessos recomendados para demonstração

**Perfil de funcionário:**

```text
mariana@example.com
```

**Perfil de cliente:**

```text
ana@example.com
```

Não é necessário informar uma senha.

Como o objetivo principal do projeto é demonstrar a integração e a manipulação de um banco de dados relacional, foi adotado um mecanismo simplificado de identificação dos usuários, destinado exclusivamente ao contexto acadêmico.

---

## 💻 Operações SQL

A aplicação realiza operações de consulta, inserção, atualização e exclusão de dados diretamente no PostgreSQL.

As instruções SQL estão implementadas principalmente no arquivo:

```text
app/api/[action]/route.ts
```

A configuração da conexão com o banco de dados e o gerenciamento das transações estão disponíveis no arquivo:

```text
lib/db.ts
```

Para facilitar a leitura, a documentação e a avaliação do projeto, todas as instruções SQL utilizadas pela aplicação também foram centralizadas no arquivo:

**[sql/03_dml.sql](./sql/03_dml.sql)**

Esse arquivo apresenta as operações organizadas por tipo de instrução SQL, acompanhadas de comentários que descrevem suas respectivas finalidades.

### SELECT — Consulta de dados

As instruções SELECT são utilizadas para:

- Identificação do usuário durante o login;
- Consulta dos dados do usuário conectado;
- Listagem das categorias;
- Listagem dos livros cadastrados;
- Pesquisa de livros por título ou autor;
- Filtragem de livros por categoria;
- Consulta dos clientes cadastrados;
- Consulta do histórico de vendas e compras;
- Consulta dos indicadores do painel administrativo.

### INSERT — Inserção de dados

As instruções INSERT são utilizadas para:

- Cadastro de livros;
- Associação de livros às categorias;
- Cadastro de usuários;
- Cadastro de clientes;
- Registro de novas vendas.

### UPDATE — Atualização de dados

As instruções UPDATE são utilizadas para:

- Atualização das informações dos livros;
- Atualização de preços;
- Atualização das quantidades em estoque;
- Atualização das informações dos usuários;
- Atualização das informações dos clientes;
- Atualização dos dados pessoais;
- Redução da quantidade em estoque após uma compra.

### DELETE — Exclusão de dados

As instruções DELETE são utilizadas para:

- Exclusão das associações entre livros e categorias;
- Exclusão de livros;
- Exclusão de clientes;
- Exclusão dos registros de usuários associados aos clientes removidos.

### Atendimento aos requisitos da atividade

| Operação SQL | Quantidade mínima exigida | Quantidade implementada |
| ------------ | ------------------------: | ----------------------: |
| SELECT       |                         5 |                       9 |
| INSERT       |                         3 |                       5 |
| UPDATE       |                         2 |                       7 |
| DELETE       |                         2 |                       4 |
| Total        |                        12 |                      25 |

A contagem considera as instruções distintas documentadas no arquivo `03_dml.sql`, incluindo as variações das consultas do catálogo e as operações que compõem as transações.

### Consultas parametrizadas

As instruções SQL utilizam parâmetros representados por `$1`, `$2`, `$3`, entre outros.

Esses parâmetros são preenchidos pelo backend durante a execução das consultas, por meio da biblioteca `pg`.

A utilização de consultas parametrizadas permite separar os comandos SQL dos valores fornecidos pelos usuários, contribuindo para a prevenção de ataques de SQL Injection.

### Controle de transações

O projeto utiliza transações para garantir a consistência das operações que envolvem múltiplas instruções SQL.

As transações são controladas por meio dos comandos:

- `BEGIN`: inicia uma transação;
- `COMMIT`: confirma as alterações realizadas;
- `ROLLBACK`: desfaz as alterações caso ocorra algum erro.

Um exemplo de utilização de transações ocorre durante a realização de uma compra, em que a atualização da quantidade em estoque e o registro da venda devem ser concluídos de forma conjunta.

Caso alguma dessas operações não seja concluída corretamente, a transação é desfeita, evitando inconsistências no banco de dados.

### Observação sobre o arquivo DML

O arquivo `03_dml.sql` possui finalidade documental e não deve ser executado integralmente no SQL Editor do Neon.

As instruções contidas nesse arquivo utilizam parâmetros fornecidos dinamicamente pela aplicação e incluem operações que podem alterar ou excluir registros do banco de dados.

Para inicializar o sistema, devem ser executados apenas os arquivos `01_ddl.sql` e `02_povoamento.sql`, nessa ordem.

---

## 🧪 Roteiro de testes

Para verificar o funcionamento da aplicação e demonstrar as operações realizadas no banco de dados, recomenda-se seguir o roteiro abaixo.

### 1. Testar o perfil de funcionário

Realize o login utilizando:

```text
mariana@example.com
```

Em seguida:

1. Visualize os indicadores do painel administrativo.
2. Acesse o catálogo de livros.
3. Realize uma pesquisa por título ou autor.
4. Filtre os livros por categoria.
5. Cadastre um novo livro.
6. Edite as informações do livro cadastrado.
7. Atualize seu preço e sua quantidade em estoque.
8. Exclua o livro cadastrado.
9. Acesse a seção de clientes.
10. Cadastre um novo cliente.
11. Edite as informações do cliente cadastrado.
12. Exclua o cliente cadastrado.
13. Consulte o histórico de vendas.
14. Acesse a seção Minha conta.
15. Realize uma atualização dos dados pessoais.
16. Encerre a sessão.

Para demonstrar as operações de exclusão, recomenda-se utilizar livros e clientes recém-cadastrados, sem vendas vinculadas.

### 2. Testar o perfil de cliente

Realize o login utilizando:

```text
ana@example.com
```

Em seguida:

1. Visualize o catálogo de livros.
2. Realize uma pesquisa por título ou autor.
3. Filtre os livros por categoria.
4. Selecione um livro disponível em estoque.
5. Visualize suas informações detalhadas.
6. Realize a compra de um exemplar.
7. Acesse a seção Minhas compras.
8. Verifique se a nova compra foi registrada.
9. Acesse a seção Minha conta.
10. Realize uma atualização dos dados pessoais.
11. Encerre a sessão.

### 3. Verificar o registro da venda

Após realizar uma compra como cliente, acesse novamente o sistema utilizando o perfil de funcionário.

Verifique se:

- A nova venda está presente no histórico de vendas;
- A quantidade em estoque do livro adquirido foi reduzida em uma unidade;
- Os indicadores do painel administrativo foram atualizados;
- O valor registrado na venda corresponde ao preço do livro no momento da compra.

### 4. Verificar os dados diretamente no Neon

Também é possível acompanhar as alterações realizadas pela aplicação utilizando o SQL Editor do Neon.

Para consultar os livros:

```sql
SELECT *
FROM livro
ORDER BY id;
```

Para consultar os clientes:

```sql
SELECT u.id, u.nome, u.email, u.celular,
       c.data_nascimento
FROM usuario u
INNER JOIN cliente c
    ON u.id = c.id_usuario
ORDER BY u.id;
```

Para consultar as vendas:

```sql
SELECT v.id,
       u.nome AS cliente,
       l.titulo AS livro,
       v.data_venda,
       v.preco_venda
FROM venda v
INNER JOIN usuario u
    ON u.id = v.id_cliente
INNER JOIN livro l
    ON l.id = v.id_livro
ORDER BY v.id;
```

Para consultar a quantidade de vendas e o faturamento total:

```sql
SELECT COUNT(*) AS total_vendas,
       COALESCE(SUM(preco_venda), 0) AS faturamento
FROM venda;
```

Após o povoamento inicial, antes da realização de novas compras, o resultado esperado é de oito vendas registradas e um faturamento total de R$ 389,20.

Essas consultas adicionais permitem verificar a persistência dos dados e confirmar que as operações realizadas nas interfaces estão refletidas no banco de dados.

---

## 📦 Compilação da aplicação

Além da execução em ambiente de desenvolvimento, é possível gerar uma versão compilada da aplicação.

Para isso, encerre o servidor de desenvolvimento, caso esteja em execução, e utilize o seguinte comando:

```bash
npm run build
```

Esse comando realiza a compilação da aplicação, incluindo as verificações necessárias para a geração da versão de produção.

Caso a compilação seja concluída com sucesso, execute:

```bash
npm run start
```

Em seguida, acesse:

http://localhost:3000

O arquivo `.env.local` deverá permanecer configurado para permitir a comunicação com o banco de dados.

### Resumo dos comandos

| Comando         | Finalidade                                           |
| --------------- | ---------------------------------------------------- |
| `node -v`       | Verificar a versão do Node.js.                       |
| `npm -v`        | Verificar a versão do npm.                           |
| `git --version` | Verificar a instalação do Git.                       |
| `npm install`   | Instalar as dependências do projeto.                 |
| `npm run dev`   | Executar a aplicação em ambiente de desenvolvimento. |
| `npm run build` | Compilar a aplicação.                                |
| `npm run start` | Executar a versão compilada da aplicação.            |
| `Ctrl + C`      | Encerrar o servidor em execução.                     |

---

## ⚠️ Possíveis problemas e soluções

### Node.js ou npm não reconhecido

Caso os comandos `node -v` ou `npm -v` não sejam reconhecidos, verifique se o Node.js está instalado corretamente.

Após a instalação, pode ser necessário fechar e abrir novamente o terminal.

### Erro durante a instalação das dependências

Verifique se:

- O terminal está localizado na raiz do projeto;
- O arquivo `package.json` está presente;
- A versão do Node.js é compatível com o projeto;
- Existe conexão com a internet.

Após realizar essas verificações, execute novamente:

```bash
npm install
```

### Erro de conexão com o banco de dados

Verifique se:

- O projeto no Neon foi criado corretamente;
- O banco de dados selecionado é o mesmo utilizado na execução dos scripts SQL;
- A variável `DATABASE_URL` está configurada corretamente;
- O arquivo `.env.local` está localizado na raiz do projeto;
- A URL de conexão foi copiada integralmente;
- As credenciais de acesso ao banco de dados estão válidas;
- Existe conexão com a internet.

Caso o arquivo `.env.local` seja alterado, encerre e reinicie o servidor:

```bash
npm run dev
```

### Tabelas ou registros não encontrados

Verifique se os arquivos SQL foram executados na ordem correta:

```text
1. sql/01_ddl.sql
2. sql/02_povoamento.sql
```

Certifique-se de que ambos foram executados no mesmo banco de dados utilizado pela aplicação.

Não execute novamente os scripts em um banco já configurado sem antes verificar quais tabelas e registros estão presentes.

### Usuário não encontrado durante o login

Verifique se o script de povoamento foi executado corretamente e se o e-mail ou número de celular informado corresponde a um usuário cadastrado.

Também é possível consultar os usuários diretamente no Neon:

```sql
SELECT id, nome, email, celular
FROM usuario
ORDER BY id;
```

### Não foi possível excluir um livro ou cliente

Livros e clientes que possuem vendas vinculadas não podem ser excluídos.

Essa restrição faz parte das regras de negócio da aplicação e contribui para a preservação da integridade referencial do banco de dados.

Para testar as operações de exclusão, utilize registros recém-cadastrados que ainda não possuam vendas associadas.

### Porta 3000 em utilização

Caso a porta padrão esteja ocupada, utilize o endereço alternativo apresentado pelo Next.js no terminal.

Também é possível definir outra porta manualmente:

```bash
npm run dev -- --port 3001
```

Nesse caso, a aplicação estará disponível em:

http://localhost:3001

### Imagens das capas não carregadas

Algumas capas dos livros são obtidas por meio de URLs externas.

Caso uma imagem esteja indisponível, a aplicação apresenta uma representação visual alternativa, sem comprometer as funcionalidades de consulta e compra.

---

## 🔒 Segurança e limitações

A Booktown foi desenvolvida exclusivamente para fins acadêmicos, com foco na implementação e manipulação de um banco de dados relacional.

O projeto apresenta as seguintes características e limitações:

- Utilização de consultas SQL parametrizadas;
- Verificação dos perfis de acesso no backend;
- Utilização de variáveis de ambiente para armazenamento das credenciais do banco de dados;
- Utilização de transações para operações que exigem consistência;
- Identificação simplificada dos usuários por e-mail ou celular;
- Utilização de um mecanismo demonstrativo de sessão, sem assinatura;
- Ausência de autenticação por senha;
- Ausência de integração com sistemas de pagamento;
- Simulação das operações de compra e venda.

O mecanismo de acesso implementado não comprova a identidade dos usuários e não constitui um sistema de autenticação seguro para utilização em produção.

Por esse motivo, a aplicação deve ser utilizada em um ambiente acadêmico e controlado, com dados fictícios.

---

## 🎓 Considerações finais

O desenvolvimento da Booktown possibilitou a aplicação prática dos conceitos estudados na disciplina de Banco de Dados I, incluindo modelagem relacional, criação de tabelas, definição de chaves primárias e estrangeiras, integridade referencial, consultas SQL, manipulação de dados e controle de transações.

A integração entre a aplicação web e o PostgreSQL permitiu demonstrar como as operações realizadas pelo usuário em uma interface podem ser traduzidas em instruções SQL executadas diretamente em um banco de dados relacional.

A centralização dos scripts SQL na pasta `sql/` contribui para a organização, documentação e compreensão da implementação, facilitando tanto a configuração do ambiente quanto a análise das operações realizadas pelo sistema.

Dessa forma, a Booktown apresenta uma aplicação funcional que simula o gerenciamento de uma livraria e demonstra a utilização de um banco de dados relacional integrado a uma aplicação web.

---

## 👩‍💻 Equipe

Projeto desenvolvido como trabalho prático da disciplina de Banco de Dados I.

**Professor:** Leonardo Oliveira Moreira

**Integrantes:**

- Maria Leydiane de Melo
- Samuel Bruno Silva Secunde
- Gabriel Vitor Sales Nascimento

---

📚 **Booktown.**
