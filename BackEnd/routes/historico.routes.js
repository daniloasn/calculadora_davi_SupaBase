const historicoController = require("../controllers/historico.controller");

async function historicoRoutes(fastify) {
  fastify.get("/historico/:usuario_id", historicoController.listarHistorico);
}

module.exports = historicoRoutes;
