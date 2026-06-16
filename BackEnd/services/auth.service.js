const usuarioRepository = require("../repositories/usuario.repository");

async function cadastrarUsuario(nome, email, senha) {
  if (!nome || !email || !senha) {
    return {
      ok: false,
      erro: "Preencha nome, email e senha"
    };
  }

  try {
    await usuarioRepository.criarUsuario(
      nome.trim(),
      email.trim().toLowerCase(),
      senha
    );

    return { ok: true };
  } catch (err) {
    console.log("ERRO AO CADASTRAR:", err);

    return {
      ok: false,
      erro: err.message
    };
  }
}

async function loginUsuario(email, senha) {
  if (!email || !senha) {
    return {
      ok: false,
      erro: "Preencha email e senha"
    };
  }

  try {
    const usuario = await usuarioRepository.buscarPorEmail(email.trim().toLowerCase());

    if (!usuario) {
      return { erro: "Usuário não encontrado" };
    }

    if (usuario.senha !== senha) {
      return { erro: "Senha incorreta" };
    }

    return {
      ok: true,
      usuario_id: usuario.id
    };
  } catch (err) {
    console.log("ERRO NO LOGIN:", err);

    return {
      ok: false,
      erro: err.message
    };
  }
}

module.exports = {
  cadastrarUsuario,
  loginUsuario
};
