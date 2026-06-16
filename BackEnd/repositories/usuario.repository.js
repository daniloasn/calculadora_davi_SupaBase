const pool = require("../db");

async function criarUsuario(nome, email, senha) {
  await pool.query(
    "insert into usuarios (nome, email, senha) values ($1, $2, $3)",
    [nome, email, senha]
  );
}

async function buscarPorEmail(email) {
  const result = await pool.query(
    "select * from usuarios where lower(email) = lower($1)",
    [email]
  );

  return result.rows[0];
}

module.exports = {
  criarUsuario,
  buscarPorEmail
};
