const historicoService = require("../services/historico.service");

async function listarHistorico(request, reply) {
  const { usuario_id } = request.params;

  const resultado = await historicoService.listarPorUsuario(usuario_id);

  return resultado;
}

module.exports = {
  listarHistorico
};
