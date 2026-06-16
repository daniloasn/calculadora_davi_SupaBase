const calculadoraService = require("../services/calculadora.service");

async function calcular(request, reply) {
  const { expressao, usuario_id } = request.body;

  const resultado = await calculadoraService.calcularExpressao(expressao, usuario_id);

  return resultado;
}

module.exports = {
  calcular
};
