import { pool } from "@/lib/db";

// GET all categories
export async function GET() {
  try {
    const result = await pool.query(
      "SELECT * FROM categories"
    );

    return Response.json(result.rows);
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch categories" },
      { status: 500 }
    );
  }
}

// ADD category
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name } = body;

    const result = await pool.query(
      `
      INSERT INTO categories (name)
      VALUES ($1)
      RETURNING *
      `,
      [name]
    );

    return Response.json(result.rows[0]);
  } catch (error) {
    return Response.json(
      { error: "Failed to add category" },
      { status: 500 }
    );
  }
}

// DELETE category
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const id = searchParams.get("id");

    await pool.query(
      `
      DELETE FROM categories
      WHERE cat_id = $1
      `,
      [id]
    );

    return Response.json({
      message: "Category deleted",
    });
  } catch (error) {
    return Response.json(
      { error: "Delete failed" },
      { status: 500 }
    );
  }
}

// UPDATE category
export async function PUT(req: Request) {
  try {
    const body = await req.json();

    const { cat_id, name } = body;

    const result = await pool.query(
      `
      UPDATE categories
      SET name = $1
      WHERE cat_id = $2
      RETURNING *
      `,
      [name, cat_id]
    );

    return Response.json(result.rows[0]);
  } catch (error) {
    return Response.json(
      { error: "Update failed" },
      { status: 500 }
    );
  }
}