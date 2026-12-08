BEGIN;

INSERT INTO
    usuario (nome, email, celular)
VALUES
    (
        'Ana Beatriz Silva',
        'ana@example.com',
        '85990000001'
    ),
    (
        'Maria Oliveira',
        'maria@example.com',
        '85990000002'
    ),
    (
        'Pedro Henrique Costa',
        'pedro@example.com',
        '85990000003'
    ),
    (
        'Juliana Santos',
        'juliana@example.com',
        '85990000004'
    ),
    (
        'Lucas Almeida',
        'lucas@example.com',
        '85990000005'
    ),
    (
        'Camila Rodrigues',
        'camila@example.com',
        '85990000006'
    ),
    (
        'Rafael Ferreira',
        'rafael@example.com',
        '85990000007'
    ),
    (
        'Mariana Souza',
        'mariana@example.com',
        '85990000008'
    );

INSERT INTO
    cliente
VALUES
    (1, '2002-05-15'),
    (2, '1998-08-22'),
    (3, '2001-03-10'),
    (4, '1995-11-30'),
    (5, '2003-07-18');

INSERT INTO
    funcionario
VALUES
    (6, 'Vendedor'),
    (7, 'Vendedor'),
    (8, 'Gerente');

INSERT INTO
    livro (
        titulo,
        autor,
        sinopse,
        preco,
        estoque,
        url_imagem
    )
VALUES
    (
        'A Hora da Estrela',
        'Clarice Lispector',
        'A história de Macabéa, uma jovem nordestina que enfrenta dificuldades e a invisibilidade social no Rio de Janeiro.',
        39.90,
        15,
        'https://rocco.com.br/wp-content/uploads/2022/12/9786555320350_vi_02-1.png'
    ),
    (
        'Dom Casmurro',
        'Machado de Assis',
        'Bentinho relembra sua relação com Capitu em uma narrativa marcada pelo ciúme, pela dúvida e pela memória.',
        34.90,
        20,
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIAIRlAhDi8iXkHmO_QiiDoHJbIdZtKcyUQKfN_4rKtNtsVu2uNfYyNKNl&s=10'
    ),
    (
        'O Pequeno Príncipe',
        'Antoine de Saint-Exupéry',
        'Um pequeno príncipe viaja por diferentes planetas e reflete sobre amizade, amor e o sentido da vida.',
        29.90,
        25,
        'https://www.edipro.com.br/wp-content/uploads/2020/09/Pequeno-principe-O-grande-9788567097107-600x863.jpg'
    ),
    (
        'Jogos Vorazes',
        'Suzanne Collins',
        'Katniss Everdeen participa de uma competição mortal organizada por um governo autoritário.',
        59.90,
        12,
        'https://livrariascuritiba.vteximg.com.br/arquivos/ids/2134167-1000-1000/lv487170_1.jpg?v=638224248455870000'
    ),
    (
        'Orgulho e Preconceito',
        'Jane Austen',
        'Elizabeth Bennet enfrenta expectativas sociais e preconceitos enquanto conhece o senhor Darcy.',
        44.90,
        10,
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgdgR9fN1rbw1fAqXo_uKV6pXwMZzohgED1o4yyLaE5w&s=10'
    ),
    (
        'O Hobbit',
        'J. R. R. Tolkien',
        'Bilbo Bolseiro embarca em uma aventura ao lado de anões para recuperar um reino dominado por um dragão.',
        69.90,
        8,
        'https://livrariascuritiba.vteximg.com.br/arquivos/ids/1916508/LV449170.jpg?v=638619786411000000'
    ),
    (
        '1984',
        'George Orwell',
        'Em uma sociedade controlada por um regime totalitário, Winston Smith questiona a vigilância e a manipulação da verdade.',
        49.90,
        18,
        'https://m.media-amazon.com/images/I/61t0bwt1s3L._AC_UF1000,1000_QL80_.jpg'
    ),
    (
        'A Revolução dos Bichos',
        'George Orwell',
        'Animais de uma fazenda organizam uma revolução que revela os perigos da concentração de poder.',
        34.90,
        14,
        'https://m.media-amazon.com/images/I/612QiXA+FyL._AC_UF1000,1000_QL80_.jpg'
    ),
    (
        'Harry Potter e a Pedra Filosofal',
        'J. K. Rowling',
        'Um jovem descobre que é bruxo e inicia seus estudos em uma escola de magia, onde encontra amigos e mistérios.',
        64.90,
        22,
        'https://livrariascuritiba.vteximg.com.br/arquivos/ids/1663114/LV417866.jpg?v=638761783514030000'
    ),
    (
        'O Auto da Compadecida',
        'Ariano Suassuna',
        'João Grilo e Chicó vivem aventuras no sertão nordestino em uma peça marcada pelo humor e pela crítica social.',
        39.90,
        16,
        'https://biblioteca.tc.df.gov.br/wp-content/uploads/2019/01/Capa-Auto-da-compadecida.jpg'
    );

INSERT INTO
    categoria (descricao)
VALUES
    ('Literatura Brasileira'),
    ('Romance'),
    ('Fantasia'),
    ('Distopia'),
    ('Aventura'),
    ('Clássicos');

INSERT INTO
    livro_categoria
VALUES
    (1, 1),
    (1, 2),
    (2, 1),
    (2, 6),
    (3, 6),
    (4, 4),
    (4, 5),
    (5, 2),
    (5, 6),
    (6, 3),
    (6, 5),
    (7, 4),
    (8, 4),
    (9, 3),
    (10, 1);

INSERT INTO
    venda (id_cliente, id_livro, data_venda, preco_venda)
VALUES
    (1, 1, '2026-12-01', 39.90),
    (2, 4, '2026-12-01', 59.90),
    (3, 3, '2026-12-02', 29.90),
    (4, 6, '2026-12-03', 69.90),
    (5, 9, '2026-12-04', 64.90),
    (1, 7, '2026-12-05', 49.90),
    (2, 2, '2026-12-06', 34.90),
    (3, 10, '2026-12-07', 39.90);

UPDATE livro l
SET
    estoque = l.estoque - v.quantidade
FROM
    (
        SELECT
            id_livro,
            count(*) AS quantidade
        FROM
            venda
        GROUP BY
            id_livro
    ) v
WHERE
    l.id = v.id_livro;

COMMIT;