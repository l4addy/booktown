import { NextRequest, NextResponse } from "next/server";
import { db, tx } from "../../../lib/db";
export const runtime = "nodejs";
const q = async (s: string, p: unknown[] = []) => (await db.query(s, p)).rows;
const fail = (s: string) => {
  throw new Error(s);
};
const userSql = `SELECT u.id,u.nome,u.email,u.celular, CASE WHEN f.id_usuario IS NOT NULL THEN 'funcionario' ELSE 'cliente' END AS papel FROM usuario u LEFT JOIN funcionario f ON f.id_usuario=u.id LEFT JOIN cliente c ON c.id_usuario=u.id WHERE (f.id_usuario IS NOT NULL OR c.id_usuario IS NOT NULL)`;
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ action: string }> },
) {
  try {
    const { action } = await params;
    const b = await req.json();
    if (action === "login") {
      const rows = await q(
        userSql + ` AND (lower(u.email)=lower($1) OR u.celular=$1)`,
        [String(b.login).trim()],
      );
      if (rows.length !== 1) fail("Cadastro não encontrado ou ambíguo.");
      const r = NextResponse.json(rows[0]);
      r.cookies.set("booktown_demo", String(rows[0].id), {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
      });
      return r;
    }
    if (action === "logout") {
      const r = NextResponse.json({ ok: true });
      r.cookies.delete("booktown_demo");
      return r;
    }
    const id = Number(req.cookies.get("booktown_demo")?.value);
    if (!Number.isInteger(id) || id <= 0)
      return NextResponse.json({ error: "Entre novamente." }, { status: 401 });
    const [u] = await q(userSql + " AND u.id=$1", [id]);
    if (!u)
      return NextResponse.json({ error: "Entre novamente." }, { status: 401 });
    const admin = () => {
      if (u.papel !== "funcionario") fail("Acesso exclusivo de funcionários.");
    };
    const client = () => {
      if (u.papel !== "cliente") fail("Acesso exclusivo de clientes.");
    };
    let result: unknown;
    switch (action) {
      case "me":
        result = u;
        break;
      case "categorias":
        result = await q("SELECT * FROM categoria ORDER BY descricao");
        break;
      case "livros": {
        const base = `SELECT l.*, COALESCE((SELECT json_agg(json_build_object('id',c.id,'descricao',c.descricao) ORDER BY c.descricao) FROM livro_categoria lc JOIN categoria c ON c.id=lc.id_categoria WHERE lc.id_livro=l.id),'[]'::json) AS categorias FROM livro l`;
        if (b.categoria)
          result = await q(
            base +
              ` WHERE EXISTS(SELECT 1 FROM livro_categoria lc WHERE lc.id_livro=l.id AND lc.id_categoria=$1) AND (l.titulo ILIKE $2 OR l.autor ILIKE $2) ORDER BY l.id`,
            [b.categoria, `%${b.busca || ""}%`],
          );
        else if (b.busca)
          result = await q(
            base + " WHERE l.titulo ILIKE $1 OR l.autor ILIKE $1 ORDER BY l.id",
            [`%${b.busca}%`],
          );
        else result = await q(base + " ORDER BY l.id");
        break;
      }
      case "clientes":
        admin();
        result = await q(
          "SELECT u.*,c.data_nascimento::text FROM cliente c JOIN usuario u ON u.id=c.id_usuario WHERE u.nome ILIKE $1 OR u.email ILIKE $1 ORDER BY u.id",
          [`%${b.busca || ""}%`],
        );
        break;
      case "vendas":
      case "compras": {
        if (action === "vendas") admin();
        else client();
        result = await q(
          `SELECT v.id,v.data_venda::text,v.preco_venda,l.titulo,u.nome FROM venda v JOIN livro l ON l.id=v.id_livro JOIN usuario u ON u.id=v.id_cliente WHERE ($1::int IS NULL OR v.id_cliente=$1) AND (u.nome ILIKE $2 OR l.titulo ILIKE $2) AND ($3::date IS NULL OR v.data_venda >= $3) AND ($4::date IS NULL OR v.data_venda <= $4) ORDER BY v.data_venda DESC,v.id DESC`,
          [
            action === "compras" ? id : null,
            `%${b.busca || ""}%`,
            b.inicio || null,
            b.fim || null,
          ],
        );
        break;
      }
      case "dashboard":
        admin();
        result = (
          await q(
            "SELECT (SELECT count(*) FROM livro) livros,(SELECT count(*) FROM cliente) clientes,(SELECT count(*) FROM venda) vendas,(SELECT coalesce(sum(preco_venda),0) FROM venda) faturamento",
          )
        )[0];
        break;
      case "salvarLivro": {
        admin();
        if (
          !b.titulo?.trim() ||
          !b.autor?.trim() ||
          !b.sinopse?.trim() ||
          !Number.isFinite(Number(b.preco)) ||
          Number(b.preco) < 0 ||
          !Number.isInteger(Number(b.estoque)) ||
          Number(b.estoque) < 0
        )
          fail("Preencha os campos corretamente.");
        if (b.url_imagem && !/^https?:\/\//i.test(b.url_imagem))
          fail("Informe uma URL HTTP ou HTTPS.");
        result = await tx(async (c) => {
          let lid = b.id;
          if (lid) {
            const r = await c.query(
              "UPDATE livro SET titulo=$1,autor=$2,sinopse=$3,url_imagem=$4 WHERE id=$5 RETURNING id",
              [b.titulo, b.autor, b.sinopse, b.url_imagem || null, lid],
            );
            if (!r.rowCount) fail("Livro não encontrado.");
            await c.query("UPDATE livro SET preco=$1 WHERE id=$2", [
              b.preco,
              lid,
            ]);
            await c.query("UPDATE livro SET estoque=$1 WHERE id=$2", [
              b.estoque,
              lid,
            ]);
            await c.query("DELETE FROM livro_categoria WHERE id_livro=$1", [
              lid,
            ]);
          } else {
            lid = (
              await c.query(
                "INSERT INTO livro(titulo,autor,sinopse,preco,estoque,url_imagem) VALUES($1,$2,$3,$4,$5,$6) RETURNING id",
                [
                  b.titulo,
                  b.autor,
                  b.sinopse,
                  b.preco,
                  b.estoque,
                  b.url_imagem || null,
                ],
              )
            ).rows[0].id;
          }
          for (const cat of b.categorias || [])
            await c.query("INSERT INTO livro_categoria VALUES($1,$2)", [
              lid,
              cat,
            ]);
          return { ok: true };
        });
        break;
      }
      case "excluirLivro":
        admin();
        result = await tx(async (c) => {
          await c.query("DELETE FROM livro_categoria WHERE id_livro=$1", [
            b.id,
          ]);
          await c.query("DELETE FROM livro WHERE id=$1", [b.id]);
          return { ok: true };
        });
        break;
      case "salvarCliente": {
        admin();
        if (!b.nome?.trim() || !b.email?.trim() || !b.data_nascimento)
          fail("Preencha os campos obrigatórios.");
        result = await tx(async (c) => {
          if (b.id) {
            await c.query(
              "UPDATE usuario SET nome=$1,email=$2,celular=$3 WHERE id=$4 AND EXISTS(SELECT 1 FROM cliente WHERE id_usuario=$4)",
              [b.nome, b.email, b.celular || null, b.id],
            );
            await c.query(
              "UPDATE cliente SET data_nascimento=$1 WHERE id_usuario=$2",
              [b.data_nascimento, b.id],
            );
          } else {
            const uid = (
              await c.query(
                "INSERT INTO usuario(nome,email,celular) VALUES($1,$2,$3) RETURNING id",
                [b.nome, b.email, b.celular || null],
              )
            ).rows[0].id;
            await c.query("INSERT INTO cliente VALUES($1,$2)", [
              uid,
              b.data_nascimento,
            ]);
          }
          return { ok: true };
        });
        break;
      }
      case "excluirCliente":
        admin();
        result = await tx(async (c) => {
          const r = await c.query(
            "DELETE FROM cliente WHERE id_usuario=$1 RETURNING id_usuario",
            [b.id],
          );
          if (!r.rowCount) fail("Cliente não encontrado.");
          await c.query("DELETE FROM usuario WHERE id=$1", [b.id]);
          return { ok: true };
        });
        break;
      case "comprar":
        client();
        result = await tx(async (c) => {
          const r = await c.query(
            "UPDATE livro SET estoque=estoque-1 WHERE id=$1 AND estoque>0 RETURNING preco",
            [b.id],
          );
          if (!r.rowCount) fail("Livro indisponível.");
          await c.query(
            "INSERT INTO venda(id_cliente,id_livro,preco_venda) VALUES($1,$2,$3)",
            [id, b.id, r.rows[0].preco],
          );
          return { ok: true };
        });
        break;
      case "conta":
        if (!b.nome?.trim() || !b.email?.trim())
          fail("Nome e e-mail são obrigatórios.");
        result = (
          await q(
            "UPDATE usuario SET nome=$1,email=$2,celular=$3 WHERE id=$4 RETURNING id,nome,email,celular",
            [b.nome, b.email, b.celular || null, id],
          )
        )[0];
        break;
      default:
        return NextResponse.json(
          { error: "Operação desconhecida." },
          { status: 404 },
        );
    }
    return NextResponse.json(result);
  } catch (e) {
    const err = e as { code?: string; message?: string };
    return NextResponse.json(
      {
        error:
          err.code === "23503"
            ? "Não é possível excluir um registro com vendas vinculadas."
            : err.code === "23505"
              ? "Já existe um cadastro com esse e-mail ou vínculo."
              : err.code
                ? "Não foi possível concluir a operação no banco."
                : err.message || "Erro inesperado.",
      },
      { status: 400 },
    );
  }
}
