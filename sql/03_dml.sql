-- BOOKTOWN | Banco de Dados I | PostgreSQL
-- Referencia das consultas efetivamente utilizadas pela aplicacao.
-- Fontes: app/api/[action]/route.ts e lib/db.ts (booktown.zip).
-- $1, $2 etc. sao parametros enviados pelo backend via pg.
-- Este arquivo e DOCUMENTAL: nao executar integralmente no SQL Editor.
-- As operacoes de escrita alteram dados; os IDs retornados sao reutilizados
-- pelo backend. As transacoes abaixo representam caminhos alternativos.

-- ============================================================
-- 1. SELECT: consultas e acesso
-- ============================================================

-- 1.1 Login: $1 = email ou celular.
SELECT u.id,u.nome,u.email,u.celular,
 CASE WHEN f.id_usuario IS NOT NULL THEN 'funcionario' ELSE 'cliente' END AS papel
FROM usuario u LEFT JOIN funcionario f ON f.id_usuario=u.id
LEFT JOIN cliente c ON c.id_usuario=u.id
WHERE (f.id_usuario IS NOT NULL OR c.id_usuario IS NOT NULL)
 AND (lower(u.email)=lower($1) OR u.celular=$1);

-- 1.2 Usuario conectado (tambem utilizado em Minha conta): $1 = ID.
SELECT u.id,u.nome,u.email,u.celular,
 CASE WHEN f.id_usuario IS NOT NULL THEN 'funcionario' ELSE 'cliente' END AS papel
FROM usuario u LEFT JOIN funcionario f ON f.id_usuario=u.id
LEFT JOIN cliente c ON c.id_usuario=u.id
WHERE (f.id_usuario IS NOT NULL OR c.id_usuario IS NOT NULL) AND u.id=$1;

-- 1.3 Categorias.
SELECT * FROM categoria ORDER BY descricao;

-- 1.4 Catalogo completo, com categorias agregadas em JSON.
SELECT l.*, COALESCE((SELECT json_agg(json_build_object('id',c.id,'descricao',c.descricao) ORDER BY c.descricao) FROM livro_categoria lc JOIN categoria c ON c.id=lc.id_categoria WHERE lc.id_livro=l.id),'[]'::json) AS categorias FROM livro l ORDER BY l.id;

-- 1.5 Pesquisa por titulo ou autor: $1 = %termo%.
SELECT l.*, COALESCE((SELECT json_agg(json_build_object('id',c.id,'descricao',c.descricao) ORDER BY c.descricao) FROM livro_categoria lc JOIN categoria c ON c.id=lc.id_categoria WHERE lc.id_livro=l.id),'[]'::json) AS categorias FROM livro l WHERE l.titulo ILIKE $1 OR l.autor ILIKE $1 ORDER BY l.id;

-- 1.6 Filtro por categoria: $1 = ID da categoria; $2 = %termo% (ou %%).
SELECT l.*, COALESCE((SELECT json_agg(json_build_object('id',c.id,'descricao',c.descricao) ORDER BY c.descricao) FROM livro_categoria lc JOIN categoria c ON c.id=lc.id_categoria WHERE lc.id_livro=l.id),'[]'::json) AS categorias FROM livro l WHERE EXISTS(SELECT 1 FROM livro_categoria lc WHERE lc.id_livro=l.id AND lc.id_categoria=$1) AND (l.titulo ILIKE $2 OR l.autor ILIKE $2) ORDER BY l.id;

-- 1.7 Clientes: $1 = %termo% (ou %%).
SELECT u.*,c.data_nascimento::text FROM cliente c JOIN usuario u ON u.id=c.id_usuario WHERE u.nome ILIKE $1 OR u.email ILIKE $1 ORDER BY u.id;

-- 1.8 Historico de vendas e Minhas compras (mesma consulta).
-- $1 = NULL para funcionario ou ID do cliente conectado;
-- $2 = %termo%; $3 = data inicial ou NULL; $4 = data final ou NULL.
SELECT v.id,v.data_venda::text,v.preco_venda,l.titulo,u.nome FROM venda v JOIN livro l ON l.id=v.id_livro JOIN usuario u ON u.id=v.id_cliente WHERE ($1::int IS NULL OR v.id_cliente=$1) AND (u.nome ILIKE $2 OR l.titulo ILIKE $2) AND ($3::date IS NULL OR v.data_venda >= $3) AND ($4::date IS NULL OR v.data_venda <= $4) ORDER BY v.data_venda DESC,v.id DESC;

-- 1.9 Indicadores do dashboard.
SELECT (SELECT count(*) FROM livro) livros,(SELECT count(*) FROM cliente) clientes,(SELECT count(*) FROM venda) vendas,(SELECT coalesce(sum(preco_venda),0) FROM venda) faturamento;

-- ============================================================
-- 2. INSERT: cadastro de livros e clientes
-- ============================================================

-- 2.1 Novo livro: titulo, autor, sinopse, preco, estoque, URL.
BEGIN;
INSERT INTO livro(titulo,autor,sinopse,preco,estoque,url_imagem) VALUES($1,$2,$3,$4,$5,$6) RETURNING id;
-- Repetir para cada categoria selecionada: ID retornado, ID categoria.
INSERT INTO livro_categoria VALUES($1,$2);
COMMIT;

-- 2.2 Novo cliente: nome, email, celular.
BEGIN;
INSERT INTO usuario(nome,email,celular) VALUES($1,$2,$3) RETURNING id;
-- ID retornado, data de nascimento.
INSERT INTO cliente VALUES($1,$2);
COMMIT;

-- 2.3 Compra: primeiro desconta estoque e recupera preco atual.
BEGIN;
-- $1 = ID do livro; se nenhuma linha for retornada, abortar.
UPDATE livro SET estoque=estoque-1 WHERE id=$1 AND estoque>0 RETURNING preco;
-- ID cliente conectado, ID livro, preco retornado.
INSERT INTO venda(id_cliente,id_livro,preco_venda) VALUES($1,$2,$3);
COMMIT;

-- ============================================================
-- 3. UPDATE: edicao de livros, clientes e conta
-- ============================================================

-- 3.1 Edicao de livro (uma transacao).
BEGIN;
-- Titulo, autor, sinopse, URL, ID livro.
UPDATE livro SET titulo=$1,autor=$2,sinopse=$3,url_imagem=$4 WHERE id=$5 RETURNING id;
-- Preco, ID livro.
UPDATE livro SET preco=$1 WHERE id=$2;
-- Estoque, ID livro.
UPDATE livro SET estoque=$1 WHERE id=$2;
-- Substitui os vinculos de categorias: ID livro.
DELETE FROM livro_categoria WHERE id_livro=$1;
-- Repetir para cada categoria selecionada: ID livro, ID categoria.
INSERT INTO livro_categoria VALUES($1,$2);
COMMIT;

-- 3.2 Edicao de cliente (uma transacao).
BEGIN;
-- Nome, email, celular, ID cliente.
UPDATE usuario SET nome=$1,email=$2,celular=$3 WHERE id=$4 AND EXISTS(SELECT 1 FROM cliente WHERE id_usuario=$4);
-- Data de nascimento, ID cliente.
UPDATE cliente SET data_nascimento=$1 WHERE id_usuario=$2;
COMMIT;

-- 3.3 Minha conta: nome, email, celular, ID usuario conectado.
UPDATE usuario SET nome=$1,email=$2,celular=$3 WHERE id=$4 RETURNING id,nome,email,celular;

-- ============================================================
-- 4. DELETE: exclusoes administrativas
-- ============================================================

-- 4.1 Excluir livro: $1 = ID livro em ambos os comandos.
-- Se houver vendas vinculadas, a FK impede a exclusao e ocorre rollback.
BEGIN;
DELETE FROM livro_categoria WHERE id_livro=$1;
DELETE FROM livro WHERE id=$1;
COMMIT;

-- 4.2 Excluir cliente: $1 = ID cliente em ambos os comandos.
-- Se nao existir cliente ou houver vendas vinculadas, ocorre rollback.
BEGIN;
DELETE FROM cliente WHERE id_usuario=$1 RETURNING id_usuario;
DELETE FROM usuario WHERE id=$1;
COMMIT;

-- ============================================================
-- 5. Controle de transacoes (lib/db.ts)
-- ============================================================
-- BEGIN e COMMIT aparecem nos fluxos acima. Em caso de erro, o backend
-- executa ROLLBACK em vez de COMMIT, na mesma conexao.
-- ROLLBACK;
-- Logout nao executa SQL: apenas remove o cookie de acesso demonstrativo.
-- Fim do arquivo.
