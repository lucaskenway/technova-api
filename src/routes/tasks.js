const { Router } = require('express');
const {
  listarTarefas,
  buscarTarefa,
  criarTarefa,
  atualizarTarefa,
  removerTarefa,
} = require('../controllers/tasksController');

const router = Router();

router.get('/', listarTarefas);
router.get('/:id', buscarTarefa);
router.post('/', criarTarefa);
router.put('/:id', atualizarTarefa);
router.delete('/:id', removerTarefa);

module.exports = router;
