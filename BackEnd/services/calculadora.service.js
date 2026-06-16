const mathUtils = require("../utils/math.utils");
const historicoRepository = require("../repositories/historico.repository");

async function calcularExpressao(expressao, usuario_id) {
  if (!expressao) {
    return { resultado: "Expressão vazia" };
  }

  try {
    const resultado = mathUtils.calcular(expressao);

    await historicoRepository.salvarHistorico(
      usuario_id || 1,
      expressao,
      resultado.toString()
    );

    return { resultado };
  } catch (err) {
    console.log("ERRO AO CALCULAR:", err);

    return { resultado: "Erro" };
  }
}

module.exports = {
  calcularExpressao
};
