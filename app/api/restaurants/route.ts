import { pool } from "@/lib/db";

// GET all restaurants
export async function GET() {
  try {
    const result = await pool.query(
      "SELECT * FROM restaurants"
    );

    return Response.json(result.rows);
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch restaurants" },
      { status: 500 }
    );
  }
}

// ADD restaurant
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, address } = body;

    const result = await pool.query(
      `
      INSERT INTO restaurants (name, address)
      VALUES ($1, $2)
      RETURNING *
      `,
      [name, address]
    );

    return Response.json(result.rows[0]);
  } catch (error) {
    return Response.json(
      { error: "Failed to add restaurant" },
      { status: 500 }
    );
  }
}

// DELETE restaurant
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const id = searchParams.get("id");

    await pool.query(
      "DELETE FROM restaurants WHERE restaurant_id = $1",
      [id]
    );

    return Response.json({
      message: "Restaurant deleted",
    });
  } catch (error) {
    return Response.json(
      { error: "Delete failed" },
      { status: 500 }
    );
  }
}

// UPDATE restaurant
export async function PUT(req: Request) {
  try {
    const body = await req.json();

    const {
      restaurant_id,
      name,
      address,
    } = body;

    const result = await pool.query(
      `
      UPDATE restaurants
      SET
        name = $1,
        address = $2
      WHERE restaurant_id = $3
      RETURNING *
      `,
      [name, address, restaurant_id]
    );

    return Response.json(result.rows[0]);
  } catch (error) {
    return Response.json(
      { error: "Update failed" },
      { status: 500 }
    );
  }
}