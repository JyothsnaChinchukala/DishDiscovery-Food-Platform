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

    const id = event.pathParameters?.id;
    if (!id) return json(400, { message: "Missing cart item id" });

    const body = event.body ? JSON.parse(event.body) : {};
    const quantity = Number(body.quantity);
    if (!Number.isFinite(quantity) || quantity < 0)
      return json(400, { message: "Invalid quantity" });

    const db = getPool();

    if (quantity === 0) {
      const [delRes] = await db.execute(
        `DELETE FROM cart WHERE id = ? AND user_id = ?`,
        [id, userSub]
      );
      if (delRes.affectedRows === 0)
        return json(404, { message: "Item not found or not yours" });
      return json(200, { message: "Cart item removed" });
    }

    const [result] = await db.execute(
      `UPDATE cart SET quantity = ? WHERE id = ?`,
      [quantity, id]
    );

    if (result.affectedRows === 0)
      return json(404, { message: "Item not found or not yours" });
    return json(200, { message: "Cart item updated", id, quantity });
  } catch (err) {
    console.error("putCartItem error:", err);
    return json(500, { message: "server error", error: err.message });
  }
};
