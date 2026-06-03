import { pool } from "@/lib/db";

// GET all orders
export async function GET() {
  try {
    const result = await pool.query(`
      SELECT * FROM orders ORDER BY created_at DESC
    `);

    return Response.json(result.rows);
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

// CREATE ORDER
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { cust_id, items } = body;

    let total = 0;

    // STEP 1: calculate total
    for (let item of items) {
      const result = await pool.query(
        "SELECT price FROM menu_items WHERE item_id = $1",
        [item.item_id]
      );

      total += result.rows[0].price * item.quantity;
    }

    // STEP 2: insert order
    const orderRes = await pool.query(
      `
      INSERT INTO orders (cust_id, total, status, created_at)
      VALUES ($1, $2, 'pending', NOW())
      RETURNING *
      `,
      [cust_id, total]
    );

    const order_id = orderRes.rows[0].order_id;

    // STEP 3: insert order items
    for (let item of items) {
      await pool.query(
        `
        INSERT INTO order_items (order_id, item_id, quantity)
        VALUES ($1, $2, $3)
        `,
        [order_id, item.item_id, item.quantity]
      );
    }

    return Response.json({
      message: "Order placed successfully",
      order_id,
      total,
    });
  } catch (error) {
    return Response.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}