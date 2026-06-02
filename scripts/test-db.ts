
import { pool } from "../lib/db";
async function test() {
  try {
    const res = await pool.query("SELECT NOW()");
    console.log("DB Connected Successfully:", res.rows);
  } catch (error) {
    console.error("DB Connection Failed:", error);
  }
}

test();