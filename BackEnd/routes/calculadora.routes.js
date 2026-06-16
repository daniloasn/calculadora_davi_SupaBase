const calculadoraController = require("../controllers/calculadora.controller");

async function calculadoraRoutes(fastify) {
  fastify.post("/calcular", calculadoraController.calcular);
}

module.exports = calculadoraRoutes;
