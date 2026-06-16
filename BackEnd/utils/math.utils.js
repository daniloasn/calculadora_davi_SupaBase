const math = require("mathjs");

function calcular(expressao) {
  return math.evaluate(expressao);
}

module.exports = {
  calcular
};
