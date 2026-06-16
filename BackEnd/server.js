const fastify = require("fastify")({ logger: true });
const cors = require("@fastify/cors");

fastify.register(cors, {
  origin: "*"
});

fastify.register(require("./routes/calculadora.routes"));
fastify.register(require("./routes/historico.routes"));
fastify.register(require("./routes/auth.routes"));

fastify.get("/", async () => {
  return { ok: true };
});

const start = async () => {
  try {
    await fastify.listen({ port: 3001 });
    console.log("Servidor rodando em http://localhost:3001");
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
