const pool = require('../config/database');

// Status válidos para uma tarefa
const STATUS_VALIDOS = ['pendente', 'em_andamento', 'concluida'];

/**
 * Retorna todas as tarefas ordenadas pela data de criação (mais recentes primeiro).
 */
async function findAll() {
  const { rows } = await pool.query(
    'SELECT * FROM tasks ORDER BY criado_em DESC'
  );
  return rows;
}

/**
 * Busca uma tarefa pelo ID.
 * Retorna null se não encontrada.
 */
async function findById(id) {
  const { rows } = await pool.query(
    'SELECT * FROM tasks WHERE id = $1',
    [id]
  );
  return rows[0] || null;
}

/**
 * Cria uma nova tarefa.
 * @param {object} dados - { titulo, descricao, status }
 */
async function create({ titulo, descricao = null, status = 'pendente' }) {
  const { rows } = await pool.query(
    `INSERT INTO tasks (titulo, descricao, status)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [titulo, descricao, status]
  );
  return rows[0];
}

/**
 * Atualiza uma tarefa existente (apenas os campos fornecidos).
 * Retorna null se o ID não existir.
 */
async function update(id, { titulo, descricao, status }) {
  // Busca o registro atual para aplicar merge parcial
  const atual = await findById(id);
  if (!atual) return null;

  const novoTitulo = titulo !== undefined ? titulo : atual.titulo;
  const novaDescricao = descricao !== undefined ? descricao : atual.descricao;
  const novoStatus = status !== undefined ? status : atual.status;

  const { rows } = await pool.query(
    `UPDATE tasks
     SET titulo = $1, descricao = $2, status = $3
     WHERE id = $4
     RETURNING *`,
    [novoTitulo, novaDescricao, novoStatus, id]
  );
  return rows[0] || null;
}

/**
 * Remove uma tarefa pelo ID.
 * Retorna true se removida, false se não encontrada.
 */
async function remove(id) {
  const { rowCount } = await pool.query(
    'DELETE FROM tasks WHERE id = $1',
    [id]
  );
  return rowCount > 0;
}

module.exports = { findAll, findById, create, update, remove, STATUS_VALIDOS };
