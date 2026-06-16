## Estrutura

- `routes/`: define as URLs da API
- `controllers/`: recebe requisições e chama os serviços
- `services/`: contém a regra de negócio
- `repositories/`: faz as consultas SQL
- `utils/`: funções auxiliares,cálculo com MathJS
- `db.js`: conexão com o Supabase

## Rodar

```bash
cd BackEnd
node server.js
```

O backend roda em:

```text
http://localhost:3001
```
