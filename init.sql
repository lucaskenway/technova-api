-- Criação da tabela de tarefas
CREATE TABLE IF NOT EXISTS tasks (
    id         SERIAL PRIMARY KEY,
    titulo     VARCHAR(255) NOT NULL,
    descricao  TEXT,
    status     VARCHAR(20)  NOT NULL DEFAULT 'pendente'
                 CHECK (status IN ('pendente', 'em_andamento', 'concluida')),
    criado_em  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Índice para buscas por status
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks (status);
