const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'tasks',
  user: process.env.DB_USER || 'tasks',
  password: process.env.DB_PASSWORD || 'tasks_dev_2024',
});

// Testa a conexão ao iniciar
pool.connect((err, client, release) => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados:', err.message);
  } else {
    console.log('Conexão com o PostgreSQL estabelecida com sucesso.');
    release();
  }
});

module.exports = pool;
