const authController = require("../controllers/auth.controller");

async function authRoutes(fastify) {
  fastify.post("/register", authController.cadastrar);
  fastify.post("/login", authController.login);
}

module.exports = authRoutes;
