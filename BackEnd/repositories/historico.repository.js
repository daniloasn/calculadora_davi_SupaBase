const pool = require("../db");

async function salvarHistorico(usuario_id, expressao, resultado) {
  await pool.query(
    "insert into historico (usuario_id, expressao, resultado) values ($1, $2, $3)",
    [usuario_id, expressao, resultado]
  );
}

async function buscarHistoricoPorUsuario(usuario_id) {
  const result = await pool.query(
    "select * from historico where usuario_id = $1 order by criado_em desc",
    [usuario_id]
  );

  return result.rows;
}

module.exports = {
  salvarHistorico,
  buscarHistoricoPorUsuario
};
