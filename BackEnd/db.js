const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres.yqnollnzfxwoojtuuhym",
  host: "aws-1-us-west-2.pooler.supabase.com",
  database: "postgres",
  password: ".",
  port: 6543,
  ssl: {
    rejectUnauthorized: false
  }
});

module.exports = pool;
