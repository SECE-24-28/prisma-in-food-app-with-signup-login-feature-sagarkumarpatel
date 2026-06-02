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

// DELETE customer
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const id = searchParams.get("id");

    if (!id) {
      return Response.json(
        { error: "Customer ID required" },
        { status: 400 }
      );
    }

    await pool.query(
      "DELETE FROM customers WHERE cust_id = $1",
      [id]
    );

    return Response.json({
      message: "Customer deleted successfully",
    });
  } catch (error) {
    return Response.json(
      { error: "Failed to delete customer" },
      { status: 500 }
    );
  }
}

// UPDATE customer
export async function PUT(req: Request) {
  try {
    const body = await req.json();

    const { cust_id, name, email, password } = body;

    const result = await pool.query(
      `
      UPDATE customers
      SET name = $1,
          email = $2,
          password = $3
      WHERE cust_id = $4
      RETURNING *
      `,
      [name, email, password, cust_id]
    );

    return Response.json(result.rows[0]);
  } catch (error) {
    return Response.json(
      { error: "Failed to update customer" },
      { status: 500 }
    );
  }
}