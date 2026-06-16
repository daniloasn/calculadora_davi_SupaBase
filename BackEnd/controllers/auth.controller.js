const authService = require("../services/auth.service");

async function cadastrar(request, reply) {
  const { nome, email, senha } = request.body;

  const resultado = await authService.cadastrarUsuario(nome, email, senha);

  return resultado;
}

async function login(request, reply) {
  const { email, senha } = request.body;

  const resultado = await authService.loginUsuario(email, senha);

  return resultado;
}

module.exports = {
  cadastrar,
  login
};
