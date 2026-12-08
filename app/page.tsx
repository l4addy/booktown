"use client";
import {
  BookOpen,
  ChevronDown,
  Coins,
  Home,
  LibraryBig,
  LogOut,
  Pencil,
  Plus,
  ReceiptText,
  Search,
  ShoppingCart,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
type Item = {
  id: number;
  nome: string;
  email: string;
  celular: string;
  papel: string;
  titulo: string;
  autor: string;
  sinopse: string;
  preco: string;
  estoque: number;
  url_imagem: string;
  categorias: { id: number; descricao: string }[];
  descricao: string;
  data_nascimento: string;
  data_venda: string;
  preco_venda: string;
};
type Draft = {
  id?: number;
  nome?: string;
  email?: string;
  celular?: string;
  data_nascimento?: string;
  titulo?: string;
  autor?: string;
  sinopse?: string;
  preco?: string;
  estoque?: number;
  url_imagem?: string;
  categorias?: number[];
};
const money = (v: unknown) =>
  Number(v || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
const date = (v: string) => v?.slice(0, 10).split("-").reverse().join("/");
async function api<T>(action: string, data: unknown = {}): Promise<T> {
  const r = await fetch("/api/" + action, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const j = await r.json();
  if (!r.ok) throw Error(j.error || "Erro na operação");
  return j;
}
function Cover({ book }: { book: Partial<Item> }) {
  const [bad, setBad] = useState(false);
  useEffect(() => setBad(false), [book.url_imagem]);
  return (
    <div className="cover">
      {book.url_imagem && !bad ? (
        <img
          src={book.url_imagem}
          alt={book.titulo || "Capa"}
          onError={() => setBad(true)}
        />
      ) : (
        <BookOpen size={40} />
      )}
    </div>
  );
}
export default function Page() {
  const [user, U] = useState<Item | null>(null),
    [ready, R] = useState(false),
    [login, L] = useState(""),
    [page, P] = useState("Início"),
    [drop, D] = useState(false),
    [rows, S] = useState<Item[]>([]),
    [cats, C] = useState<Item[]>([]),
    [recent, V] = useState<Item[]>([]),
    [stats, T] = useState<Record<string, string>>({}),
    [search, Q] = useState(""),
    [cat, K] = useState(""),
    [start, A] = useState(""),
    [end, B] = useState(""),
    [index, I] = useState(0),
    [modal, M] = useState(""),
    [draft, F] = useState<Draft>({}),
    [selected, J] = useState<Item | null>(null),
    [msg, N] = useState(""),
    [error, E] = useState(""),
    [busy, H] = useState(false),
    [rev, Refresh] = useState(0);
  const admin = user?.papel === "funcionario";
  useEffect(() => {
    api<Item>("me")
      .then(U)
      .catch(() => {})
      .finally(() => R(true));
  }, []);
  useEffect(() => {
    if (!user) return;
    let active = true;
    const load = async () => {
      try {
        if (page === "Minha conta") return;
        const filters = {
          busca: search,
          categoria: cat,
          inicio: start,
          fim: end,
        };
        if (page === "Início" && admin) {
          const [s, l, v] = await Promise.all([
            api<Record<string, string>>("dashboard"),
            api<Item[]>("livros"),
            api<Item[]>("vendas"),
          ]);
          if (active) {
            T(s);
            S(l);
            V(v);
          }
        } else {
          const action =
            page === "Clientes"
              ? "clientes"
              : page === "Histórico de vendas"
                ? "vendas"
                : page === "Minhas compras"
                  ? "compras"
                  : "livros";
          const l = await api<Item[]>(action, filters);
          if (active) S(l);
        }
        if (page === "Catálogo" || page === "Início") {
          const c = await api<Item[]>("categorias");
          if (active) C(c);
        }
      } catch (e) {
        if (active) E((e as Error).message);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [user, page, search, cat, start, end, rev, admin]);
  function go(p: string) {
    P(p);
    Q("");
    K("");
    A("");
    B("");
    I(0);
    D(false);
    E("");
    N("");
    S([]);
    if (p === "Minha conta" && user)
      F({ nome: user.nome, email: user.email, celular: user.celular || "" });
  }
  async function run(fn: () => Promise<void>) {
    H(true);
    E("");
    N("");
    try {
      await fn();
    } catch (e) {
      E((e as Error).message);
    } finally {
      H(false);
    }
  }
  const submitLogin = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      U(await api<Item>("login", { login }));
      go("Início");
    });
  };
  const logout = () =>
    run(async () => {
      await api("logout");
      U(null);
      go("Início");
      L("");
    });
  function edit(kind: string, item?: Item) {
    E("");
    M(kind);
    J(item || null);
    F(
      kind === "livro"
        ? {
            id: item?.id,
            titulo: item?.titulo || "",
            autor: item?.autor || "",
            sinopse: item?.sinopse || "",
            preco: item?.preco || "0",
            estoque: item?.estoque || 0,
            url_imagem: item?.url_imagem || "",
            categorias: item?.categorias?.map((c) => c.id) || [],
          }
        : {
            id: item?.id,
            nome: item?.nome || "",
            email: item?.email || "",
            celular: item?.celular || "",
            data_nascimento: item?.data_nascimento || "",
          },
    );
  }
  function save(e: FormEvent) {
    e.preventDefault();
    run(async () => {
      if (page === "Minha conta" && !modal) {
        const v = await api<Item>("conta", draft);
        U({ ...user!, ...v });
      } else
        await api(modal === "livro" ? "salvarLivro" : "salvarCliente", draft);
      M("");
      N("Alterações salvas com sucesso!");
      Refresh((v) => v + 1);
    });
  }
  const field = (
    key: keyof Draft,
    label: string,
    type = "text",
    required = true,
  ) => (
    <label>
      {label}
      {required && <span className="required"> *</span>}
      <input
        required={required}
        type={type}
        min={type === "number" ? 0 : undefined}
        step={key === "preco" ? "0.01" : key === "estoque" ? 1 : undefined}
        value={String(draft[key] ?? "")}
        onChange={(e) => F((d) => ({ ...d, [key]: e.target.value }))}
      />
    </label>
  );
  const nav = admin
    ? ([
        [Home, "Início"],
        [LibraryBig, "Catálogo"],
        [Users, "Clientes"],
        [ReceiptText, "Histórico de vendas"],
      ] as const)
    : ([
        [Home, "Início"],
        [ShoppingCart, "Minhas compras"],
      ] as const);
  const slice = rows.slice(index * 5, index * 5 + 5);
  const salesTable = (list: Item[], customer = false) => (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Data da {customer ? "compra" : "venda"}</th>
          {!customer && <th>Cliente</th>}
          <th>Livro</th>
          <th>Valor</th>
        </tr>
      </thead>
      <tbody>
        {list.map((v) => (
          <tr key={v.id}>
            <td>{v.id}</td>
            <td>{date(v.data_venda)}</td>
            {!customer && <td>{v.nome}</td>}
            <td>{v.titulo}</td>
            <td>{money(v.preco_venda)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
  const pagination = (
    <div className="pagination">
      <span>
        Mostrando {slice.length} de {rows.length} registros
      </span>
      <div>
        <button disabled={!index} onClick={() => I((i) => i - 1)}>
          ‹
        </button>{" "}
        <span>{index + 1}</span>{" "}
        <button
          disabled={(index + 1) * 5 >= rows.length}
          onClick={() => I((i) => i + 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
  const filters = (category = false, dates = false) => (
    <div className="filters">
      <div className="search">
        <Search size={19} />
        <input
          placeholder={
            category
              ? "Buscar por título ou autor..."
              : "Buscar por nome ou livro..."
          }
          value={search}
          onChange={(e) => {
            Q(e.target.value);
            I(0);
          }}
        />
      </div>
      {category && (
        <select
          value={cat}
          onChange={(e) => {
            K(e.target.value);
            I(0);
          }}
        >
          <option value="">Todas as categorias</option>
          {cats.map((c) => (
            <option key={c.id} value={c.id}>
              {c.descricao}
            </option>
          ))}
        </select>
      )}
      {dates && (
        <>
          <span>Período:</span>
          <input
            aria-label="Data inicial"
            type="date"
            value={start}
            onChange={(e) => {
              A(e.target.value);
              I(0);
            }}
          />
          <span>até</span>
          <input
            aria-label="Data final"
            type="date"
            value={end}
            onChange={(e) => {
              B(e.target.value);
              I(0);
            }}
          />
        </>
      )}
    </div>
  );
  if (!ready) return <div className="loading">Booktown · Carregando...</div>;
  if (!user)
    return (
      <main className="login">
        <div className="shelf" aria-hidden="true">
          {Array.from({ length: 5 }, (_, r) => (
            <div className="shelfrow" key={r}>
              {Array.from({ length: 17 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    height: `${65 + ((i * 17 + r * 13) % 35)}%`,
                    width: `${18 + ((i * 11) % 22)}px`,
                    background: [
                      "#b87582",
                      "#e4c1ae",
                      "#a68c78",
                      "#d5a5ad",
                      "#f0ddc7",
                      "#79584e",
                    ][(i + r) % 6],
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        <section className="loginform">
          <BookOpen size={65} />
          <h1>Booktown</h1>
          <h2>Bem-vindo à sua livraria!</h2>
          <p>Entre para descobrir novas histórias.</p>
          <form onSubmit={submitLogin}>
            <label>
              E-mail ou telefone
              <input
                required
                value={login}
                onChange={(e) => L(e.target.value)}
                placeholder="Informe seu e-mail ou telefone"
              />
            </label>
            {error && <div className="error">{error}</div>}
            <button className="primary" disabled={busy}>
              Entrar
            </button>
          </form>
        </section>
      </main>
    );
  return (
    <div className="shell">
      <aside>
        <div className="logo">
          <BookOpen size={57} />
        </div>
        <nav>
          {nav.map(([Icon, p]) => (
            <button
              key={p}
              className={page === p ? "active" : ""}
              onClick={() => go(p)}
            >
              <Icon size={22} />
              {p}
            </button>
          ))}
        </nav>
        <button className="exit" onClick={logout}>
          <LogOut size={22} /> Sair
        </button>
      </aside>
      <div className="workspace">
        <header>
          <h2>Olá, {user.nome.split(" ")[0]}!</h2>
          <div className="profile">
            <button className="avatarbtn" onClick={() => D(!drop)}>
              <span className="avatar">
                {user.nome
                  .split(" ")
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()}
              </span>
              <ChevronDown size={18} />
            </button>
            {drop && (
              <div className="dropdown">
                <button onClick={() => go("Minha conta")}>Minha conta</button>
                <button onClick={logout}>Sair</button>
              </div>
            )}
          </div>
        </header>
        <main className="content">
          {msg && <div className="success">{msg}</div>}
          {error && !modal && <div className="error">{error}</div>}
          {page === "Início" && admin ? (
            <>
              <h1>Visão geral</h1>
              <p>Acompanhe o desempenho da Booktown.</p>
              <div className="metrics">
                {[
                  [LibraryBig, "Livros", stats.livros],
                  [Users, "Clientes", stats.clientes],
                  [ShoppingCart, "Vendas", stats.vendas],
                  [Coins, "Faturamento", money(stats.faturamento)],
                ].map(([Icon, label, value]) => {
                  const Symbol = Icon as typeof BookOpen;
                  return (
                    <div className="metric" key={String(label)}>
                      <Symbol />
                      <div>
                        <span>{String(label)}</span>
                        <strong>{String(value ?? "—")}</strong>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="sectionhead">
                <h2>Catálogo em destaque</h2>
                <button onClick={() => go("Catálogo")}>Ver catálogo →</button>
              </div>
              <div className="cards">
                {rows.slice(0, 4).map((b) => (
                  <article key={b.id}>
                    <Cover book={b} />
                    <h3>{b.titulo}</h3>
                    <p>{b.autor}</p>
                    <strong>{money(b.preco)}</strong>
                    <small>{b.estoque} em estoque</small>
                  </article>
                ))}
              </div>
              <div className="sectionhead">
                <h2>Últimas vendas</h2>
                <button onClick={() => go("Histórico de vendas")}>
                  Ver todas →
                </button>
              </div>
              <div className="panel">{salesTable(recent.slice(0, 5))}</div>
            </>
          ) : null}
          {(page === "Catálogo" || (page === "Início" && !admin)) && (
            <>
              <div className="sectionhead">
                <div>
                  <h1>{admin ? "Catálogo" : "Descubra seu próximo livro"}</h1>
                  <p>
                    {admin
                      ? "Gerencie os livros da livraria."
                      : "Explore nosso catálogo e encontre histórias incríveis."}
                  </p>
                </div>
                {admin && (
                  <button className="primary" onClick={() => edit("livro")}>
                    <Plus size={19} /> Novo livro
                  </button>
                )}
              </div>
              {filters(true)}
              {admin ? (
                <div className="panel">
                  <table>
                    <thead>
                      <tr>
                        <th>Livro</th>
                        <th>Autor</th>
                        <th>Categorias</th>
                        <th>Preço</th>
                        <th>Estoque</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {slice.map((b) => (
                        <tr key={b.id}>
                          <td>
                            <div className="bookcell">
                              <Cover book={b} />
                              {b.titulo}
                            </div>
                          </td>
                          <td>{b.autor}</td>
                          <td>
                            {b.categorias.map((c) => c.descricao).join(", ")}
                          </td>
                          <td>{money(b.preco)}</td>
                          <td>{b.estoque}</td>
                          <td>
                            <div className="actions">
                              <button
                                aria-label="Editar livro"
                                onClick={() => edit("livro", b)}
                              >
                                <Pencil size={18} />
                              </button>
                              <button
                                aria-label="Excluir livro"
                                onClick={() => {
                                  J(b);
                                  M("excluirLivro");
                                  E("");
                                }}
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {pagination}
                </div>
              ) : (
                <div className="cards">
                  {rows.map((b) => (
                    <article key={b.id}>
                      <button
                        className="coverbutton"
                        onClick={() => {
                          J(b);
                          M("compra");
                          E("");
                        }}
                      >
                        <Cover book={b} />
                      </button>
                      <h3>{b.titulo}</h3>
                      <p>{b.autor}</p>
                      <div className="sectionhead">
                        <strong>{money(b.preco)}</strong>
                        <button
                          className="primary"
                          aria-label="Ver livro"
                          onClick={() => {
                            J(b);
                            M("compra");
                            E("");
                          }}
                        >
                          <ShoppingCart size={18} />
                        </button>
                      </div>
                      <small>{b.estoque ? "Em estoque" : "Esgotado"}</small>
                    </article>
                  ))}
                </div>
              )}
              {!rows.length && <p>Nenhum livro encontrado.</p>}
            </>
          )}
          {page === "Clientes" && (
            <>
              <div className="sectionhead">
                <div>
                  <h1>Clientes</h1>
                  <p>Gerencie os clientes cadastrados.</p>
                </div>
                <button className="primary" onClick={() => edit("cliente")}>
                  <Plus size={19} /> Novo cliente
                </button>
              </div>
              {filters()}
              <div className="panel">
                <table>
                  <thead>
                    <tr>
                      <th>Nome</th>
                      <th>E-mail</th>
                      <th>Telefone</th>
                      <th>Nascimento</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {slice.map((c) => (
                      <tr key={c.id}>
                        <td>{c.nome}</td>
                        <td>{c.email}</td>
                        <td>{c.celular || "—"}</td>
                        <td>{date(c.data_nascimento)}</td>
                        <td>
                          <div className="actions">
                            <button
                              aria-label="Editar cliente"
                              onClick={() => edit("cliente", c)}
                            >
                              <Pencil size={18} />
                            </button>
                            <button
                              aria-label="Excluir cliente"
                              onClick={() => {
                                J(c);
                                M("excluirCliente");
                                E("");
                              }}
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {pagination}
              </div>
            </>
          )}
          {(page === "Histórico de vendas" || page === "Minhas compras") && (
            <>
              <h1>{page}</h1>
              <p>
                {admin
                  ? "Consulte todas as vendas realizadas na livraria."
                  : "Acompanhe os livros que você adquiriu na Booktown."}
              </p>
              {admin && (
                <div className="metrics two">
                  <div className="metric">
                    <ShoppingCart />
                    <div>
                      <span>Total de vendas (filtro)</span>
                      <strong>{rows.length}</strong>
                    </div>
                  </div>
                  <div className="metric">
                    <Coins />
                    <div>
                      <span>Faturamento (filtro)</span>
                      <strong>
                        {money(
                          rows.reduce((s, v) => s + Number(v.preco_venda), 0),
                        )}
                      </strong>
                    </div>
                  </div>
                </div>
              )}
              {filters(false, true)}
              <div className="panel">
                {salesTable(slice, !admin)}
                {pagination}
              </div>
            </>
          )}
          {page === "Minha conta" && (
            <>
              <h1>Minha conta</h1>
              <p>Gerencie suas informações pessoais.</p>
              <form className="panel account" onSubmit={save}>
                <h2>Dados pessoais</h2>
                {field("nome", "Nome")}
                {field("email", "E-mail", "email")}
                {field("celular", "Telefone", "tel", false)}
                <div className="buttons">
                  <button type="button" onClick={() => go("Início")}>
                    Cancelar
                  </button>
                  <button className="primary" disabled={busy}>
                    Salvar alterações
                  </button>
                </div>
              </form>
            </>
          )}
        </main>
      </div>
      {modal && (
        <div className="overlay">
          <section
            role="dialog"
            aria-modal="true"
            className={
              "modal " + (modal === "livro" || modal === "compra" ? "wide" : "")
            }
          >
            <button
              className="close"
              aria-label="Fechar"
              onClick={() => {
                M("");
                E("");
              }}
            >
              <X />
            </button>
            {error && <div className="error">{error}</div>}
            {(modal === "livro" || modal === "cliente") && (
              <form onSubmit={save}>
                <h1>
                  {draft.id ? "Editar" : "Novo"}{" "}
                  {modal === "livro" ? "livro" : "cliente"}
                </h1>
                <p>Preencha as informações abaixo.</p>
                {modal === "livro" ? (
                  <div className="formgrid">
                    <div>
                      {field("titulo", "Título")}
                      {field("autor", "Autor")}
                      <label>
                        Sinopse *
                        <textarea
                          required
                          value={draft.sinopse}
                          onChange={(e) =>
                            F((d) => ({ ...d, sinopse: e.target.value }))
                          }
                        />
                      </label>
                      <div className="twofields">
                        {field("preco", "Preço (R$)", "number")}
                        {field("estoque", "Estoque", "number")}
                      </div>
                      {field("url_imagem", "URL da imagem", "url", false)}
                      <label>Categorias</label>
                      <div className="checks">
                        {cats.map((c) => (
                          <label key={c.id}>
                            <input
                              type="checkbox"
                              checked={
                                draft.categorias?.includes(c.id) || false
                              }
                              onChange={(e) =>
                                F((d) => ({
                                  ...d,
                                  categorias: e.target.checked
                                    ? [...(d.categorias || []), c.id]
                                    : (d.categorias || []).filter(
                                        (x) => x !== c.id,
                                      ),
                                }))
                              }
                            />
                            {c.descricao}
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3>Prévia da capa</h3>
                      <Cover
                        book={{
                          url_imagem: draft.url_imagem,
                          titulo: draft.titulo,
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    {field("nome", "Nome")}
                    {field("email", "E-mail", "email")}
                    <div className="twofields">
                      {field("celular", "Telefone", "tel", false)}
                      {field("data_nascimento", "Data de nascimento", "date")}
                    </div>
                  </>
                )}
                <div className="buttons">
                  <button type="button" onClick={() => M("")}>
                    Cancelar
                  </button>
                  <button className="primary" disabled={busy}>
                    {draft.id ? "Salvar alterações" : "Cadastrar"}
                  </button>
                </div>
              </form>
            )}
            {modal === "compra" && selected && (
              <>
                <div className="purchase">
                  <Cover book={selected} />
                  <div>
                    <h1>{selected.titulo}</h1>
                    <p>{selected.autor}</p>
                    <h2>{money(selected.preco)}</h2>
                    <small>{selected.estoque} em estoque</small>
                    <p>{selected.sinopse}</p>
                    <p>
                      {selected.categorias.map((c) => c.descricao).join(" · ")}
                    </p>
                  </div>
                </div>
                <div className="buttons">
                  <span>1 exemplar · compra simulada</span>
                  <button onClick={() => M("")}>Cancelar</button>
                  <button
                    className="primary"
                    disabled={busy || !selected.estoque}
                    onClick={() =>
                      run(async () => {
                        await api("comprar", { id: selected.id });
                        M("");
                        N("Compra realizada com sucesso!");
                        Refresh((v) => v + 1);
                      })
                    }
                  >
                    Comprar
                  </button>
                </div>
              </>
            )}
            {modal.startsWith("excluir") && (
              <>
                <h1>Confirmar exclusão</h1>
                <p>
                  Deseja excluir {selected?.titulo || selected?.nome}? Registros
                  com vendas não podem ser excluídos.
                </p>
                <div className="buttons">
                  <button onClick={() => M("")}>Cancelar</button>
                  <button
                    className="primary"
                    disabled={busy}
                    onClick={() =>
                      run(async () => {
                        await api(modal, { id: selected?.id });
                        M("");
                        N("Registro excluído.");
                        I(0);
                        Refresh((v) => v + 1);
                      })
                    }
                  >
                    Excluir
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
