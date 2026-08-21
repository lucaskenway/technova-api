const taskModel = require('../models/taskModel');

/**
 * GET /tasks
 * Retorna todas as tarefas.
 */
async function listarTarefas(req, res) {
  try {
    const tarefas = await taskModel.findAll();
    return res.status(200).json(tarefas);
  } catch (err) {
    console.error('Erro ao listar tarefas:', err.message);
    return res.status(500).json({ erro: 'Erro interno ao listar tarefas.' });
  }
}

/**
 * GET /tasks/:id
 * Retorna uma tarefa pelo ID.
 */
async function buscarTarefa(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: 'ID inválido.' });
    }

    const tarefa = await taskModel.findById(id);

    if (!tarefa) {
      return res.status(404).json({ erro: 'Tarefa não encontrada.' });
    }

    return res.status(200).json(tarefa);
  } catch (err) {
    console.error('Erro ao buscar tarefa:', err.message);
    return res.status(500).json({ erro: 'Erro interno ao buscar tarefa.' });
  }
}

/**
 * POST /tasks
 * Cria uma nova tarefa.
 */
async function criarTarefa(req, res) {
  try {
    const { titulo, descricao, status } = req.body;

    if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
      return res.status(400).json({ erro: 'O campo "titulo" é obrigatório.' });
    }

    if (status && !taskModel.STATUS_VALIDOS.includes(status)) {
      return res.status(400).json({
        erro: `Status inválido. Valores aceitos: ${taskModel.STATUS_VALIDOS.join(', ')}.`,
      });
    }

    const tarefa = await taskModel.create({
      titulo: titulo.trim(),
      descricao: descricao || null,
      status: status || 'pendente',
    });

    return res.status(201).json(tarefa);
  } catch (err) {
    console.error('Erro ao criar tarefa:', err.message);
    return res.status(500).json({ erro: 'Erro interno ao criar tarefa.' });
  }
}

/**
 * PUT /tasks/:id
 * Atualiza uma tarefa existente.
 */
async function atualizarTarefa(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: 'ID inválido.' });
    }

    const { titulo, descricao, status } = req.body;

    if (titulo !== undefined && (typeof titulo !== 'string' || titulo.trim() === '')) {
      return res.status(400).json({ erro: 'O campo "titulo" não pode ser vazio.' });
    }

    if (status && !taskModel.STATUS_VALIDOS.includes(status)) {
      return res.status(400).json({
        erro: `Status inválido. Valores aceitos: ${taskModel.STATUS_VALIDOS.join(', ')}.`,
      });
    }

    const tarefa = await taskModel.update(id, {
      titulo: titulo ? titulo.trim() : undefined,
      descricao,
      status,
    });

    if (!tarefa) {
      return res.status(404).json({ erro: 'Tarefa não encontrada.' });
    }

    return res.status(200).json(tarefa);
  } catch (err) {
    console.error('Erro ao atualizar tarefa:', err.message);
    return res.status(500).json({ erro: 'Erro interno ao atualizar tarefa.' });
  }
}

/**
 * DELETE /tasks/:id
 * Remove uma tarefa pelo ID.
 */
async function removerTarefa(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: 'ID inválido.' });
    }

    const removida = await taskModel.remove(id);

    if (!removida) {
      return res.status(404).json({ erro: 'Tarefa não encontrada.' });
    }

    return res.status(204).send();
  } catch (err) {
    console.error('Erro ao remover tarefa:', err.message);
    return res.status(500).json({ erro: 'Erro interno ao remover tarefa.' });
  }
}

module.exports = { listarTarefas, buscarTarefa, criarTarefa, atualizarTarefa, removerTarefa };
