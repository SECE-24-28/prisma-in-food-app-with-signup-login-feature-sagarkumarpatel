import { Pool } from "pg";

export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "foodorderingsystem",
  password: "sagar",
  port: 5432,
});