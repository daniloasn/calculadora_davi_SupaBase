const historicoRepository = require("../repositories/historico.repository");

async function listarPorUsuario(usuario_id) {
  try {
    return await historicoRepository.buscarHistoricoPorUsuario(usuario_id);
  } catch (err) {
    console.log("ERRO AO BUSCAR HISTÓRICO:", err);

    return { erro: "Erro ao buscar histórico" };
  }
}

module.exports = {
  listarPorUsuario
};
