CREATE TABLE usuarios (
    id serial PRIMARY KEY,
    email varchar(255) NOT NULL,
    nome varchar(255) NOT NULL,
    senha varchar(255) NOT NULL
);

CREATE TABLE reunioes (
    id serial PRIMARY KEY,
    titulo varchar(255) NOT NULL,
    criado_em timestamp DEFAULT CURRENT_TIMESTAMP,
    data_inicio timestamp NOT NULL,
    data_fim timestamp NOT NULL,
    organizador_id int NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE
);