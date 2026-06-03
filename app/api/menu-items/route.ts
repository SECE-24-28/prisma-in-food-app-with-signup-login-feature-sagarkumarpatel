import { pool } from "@/lib/db";

// GET all menu items
export async function GET() {
  try {
    const result = await pool.query(`
      SELECT * FROM menu_items
    `);

    return Response.json(result.rows);
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch menu items" },
      { status: 500 }
    );
  }
}

// ADD menu item
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      item_name,
      price,
      cat_id,
      restaurant_id,
    } = body;

    const result = await pool.query(
      `
      INSERT INTO menu_items
      (
        item_name,
        price,
        cat_id,
        restaurant_id
      )
      VALUES ($1, $2, $3, $4)
      RETURNING *
      `,
      [
        item_name,
        price,
        cat_id,
        restaurant_id,
      ]
    );

    return Response.json(result.rows[0]);
  } catch (error) {
    return Response.json(
      { error: "Failed to add menu item" },
      { status: 500 }
    );
  }
}

// DELETE menu item
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const id = searchParams.get("id");

    await pool.query(
      `
      DELETE FROM menu_items
      WHERE item_id = $1
      `,
      [id]
    );

    return Response.json({
      message: "Menu item deleted",
    });
  } catch (error) {
    return Response.json(
      { error: "Delete failed" },
      { status: 500 }
    );
  }
}

// UPDATE menu item
export async function PUT(req: Request) {
  try {
    const body = await req.json();

    const {
      item_id,
      item_name,
      price,
      cat_id,
      restaurant_id,
    } = body;

    const result = await pool.query(
      `
      UPDATE menu_items
      SET
        item_name = $1,
        price = $2,
        cat_id = $3,
        restaurant_id = $4
      WHERE item_id = $5
      RETURNING *
      `,
      [
        item_name,
        price,
        cat_id,
        restaurant_id,
        item_id,
      ]
    );

    return Response.json(result.rows[0]);
  } catch (error) {
    return Response.json(
      { error: "Update failed" },
      { status: 500 }
    );
  }
}