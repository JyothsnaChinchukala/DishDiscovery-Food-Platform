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
    const db = getPool();
    const userSub = event.requestContext?.authorizer?.jwt?.claims?.sub;
    const username =
      event.requestContext?.authorizer?.jwt?.claims?.name || null;
    if (!userSub) return json(401, { message: "Unauthorized" });

    const body = event.body ? JSON.parse(event.body) : {};
    const { name, price, type, description, imageUrl } = body;
    if (!name || price == null)
      return json(400, { message: "Missing required fields: name, price" });

    const query = `
      INSERT INTO food (user_id, username, name, price, type, imageUrl, description)
      VALUES (?,?,?,?,?,?,?)
    `;
    const [result] = await db.execute(query, [
      userSub,
      username,
      name,
      price,
      type || null,
      imageUrl || null,
      description || null,
    ]);

    return json(201, {
      id: result.insertId,
      message: "Item added successfully",
    });
  } catch (err) {
    console.error("addChefItem error:", err);
    return json(500, { message: "server error", error: err.message });
  }
};
