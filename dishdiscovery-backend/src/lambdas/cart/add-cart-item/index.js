const { getPool } = require("./db");

const json = (statusCode, body) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
  },
  body: JSON.stringify(body),
});

exports.handler = async (event) => {
  try {
    const userSub = event.requestContext?.authorizer?.jwt?.claims?.sub;
    if (!userSub) return json(401, { message: "Unauthorized" });

    const body = event.body ? JSON.parse(event.body) : {};
    const food_id = body.food_id;
    const quantity = Number(body.quantity) || 1;
    if (!food_id || quantity <= 0)
      return json(400, { message: "Invalid payload" });

    const db = getPool();

    // Atomic upsert: insert new row or increment existing quantity
    const [upsertRes] = await db.execute(
      `INSERT INTO cart (food_id, user_id, quantity)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
      [food_id, userSub, quantity]
    );

    // Read back the current cart row to return id and quantity
    const [rows] = await db.execute(
      `SELECT id, quantity FROM cart WHERE food_id = ? AND user_id = ?`,
      [food_id, userSub]
    );

    const cartRow = rows && rows[0] ? rows[0] : null;

    // If insert created a new row, insertId will be > 0
    if (upsertRes && upsertRes.insertId && upsertRes.insertId > 0) {
      return json(201, {
        message: "Cart item added",
        id: upsertRes.insertId,
        quantity: cartRow?.quantity || quantity,
      });
    }

    // Otherwise it was an update
    return json(200, {
      message: "Cart item updated",
      id: cartRow?.id || null,
      quantity: cartRow?.quantity || null,
    });
  } catch (err) {
    console.error("postCartItem error:", err);
    return json(500, { message: "server error", error: err.message });
  }
};
