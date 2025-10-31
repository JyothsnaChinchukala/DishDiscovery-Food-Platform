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

    const db = getPool();
    const [result] = await db.execute(`DELETE FROM cart WHERE id = ?`, [id]);
    if (result.affectedRows === 0)
      return json(404, { message: "Item not found or not yours" });

    return json(200, { message: "Cart item deleted" });
  } catch (err) {
    console.error("deleteCartItem error:", err);
    return json(500, { message: "server error", error: err.message });
  }
};
