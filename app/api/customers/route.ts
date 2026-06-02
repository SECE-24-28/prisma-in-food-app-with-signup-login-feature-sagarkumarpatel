import { pool } from "@/lib/db";

// GET customers
export async function GET() {
  const result = await pool.query("SELECT * FROM customers");
  return Response.json(result.rows);
}

// POST customer
export async function POST(req: Request) {
  const body = await req.json();

  const { name, email, password } = body;

  await pool.query(
    "INSERT INTO customers (name, email, password) VALUES ($1, $2, $3)",
    [name, email, password]
  );

  return Response.json({ message: "Customer added" });
}