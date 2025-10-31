const { getPool } = require("./db");

const json = (statusCode, body) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
  },
  body: JSON.stringify(body),
});

/**
 * If value is a full S3 URL for our bucket, extract the object key and strip query string.
 * Otherwise return the original value (null, key, or external URL).
 */
const normalizeIncomingImageUrl = (val) => {
  if (!val || typeof val !== "string") return val;
  const BUCKET = process.env.S3_BUCKET || "dishdiscovery-user-images";
  try {
    if (!/^https?:\/\//i.test(val)) return val; // already a key
    const url = new URL(val);
    // handle hosts like: bucket.s3.us-east-1.amazonaws.com, bucket.s3.amazonaws.com, bucket.s3-us-west-2.amazonaws.com
    if (
      url.hostname.includes(`${BUCKET}.s3`) ||
      url.hostname.includes(`${BUCKET}.s3-`) ||
      url.hostname.includes(`${BUCKET}.s3.`)
    ) {
      return url.pathname.replace(/^\/+/, "").split("?")[0];
    }
  } catch (e) {
    // not a valid URL -> return original
  }
  return val;
};

exports.handler = async (event) => {
  try {
    const db = getPool();
    const userSub = event.requestContext?.authorizer?.jwt?.claims?.sub;
    const username =
      event.requestContext?.authorizer?.jwt?.claims?.name || null;
    if (!userSub) return json(401, { message: "Unauthorized" });

    const { id } = event.pathParameters || {};
    if (!id) return json(400, { message: "Missing item id" });

    const body = event.body ? JSON.parse(event.body) : {};
    let { name, price, type, description, imageUrl } = body;

    // Defensive: if client sent a full S3 URL, convert to key
    imageUrl = normalizeIncomingImageUrl(imageUrl);

    if (name) {
      const [existing] = await db.execute(
        `SELECT id FROM food WHERE name = ? AND user_id = ? AND id != ?`,
        [name, userSub, id]
      );
      if (existing.length > 0) {
        const existingId = existing[0].id;
        const updateExisting = `
          UPDATE food 
          SET price = ?, type = ?, imageUrl = COALESCE(?, imageUrl), description = ?, username = ?
          WHERE id = ? AND user_id = ?
        `;
        await db.execute(updateExisting, [
          price || null,
          type || null,
          imageUrl || null,
          description || null,
          username,
          existingId,
          userSub,
        ]);
        return json(200, {
          message: "Existing item updated (duplicate name detected)",
        });
      }
    }

    const query = `
      UPDATE food 
      SET name = COALESCE(?, name),
          price = COALESCE(?, price),
          type = COALESCE(?, type),
          imageUrl = COALESCE(?, imageUrl),
          description = COALESCE(?, description),
          username = COALESCE(?, username)
      WHERE id = ? AND user_id = ?
    `;
    const [result] = await db.execute(query, [
      name || null,
      price || null,
      type || null,
      imageUrl || null,
      description || null,
      username,
      id,
      userSub,
    ]);

    if (result.affectedRows === 0)
      return json(404, { message: "Item not found or not yours" });
    return json(200, { message: "Item updated successfully" });
  } catch (err) {
    console.error("editChefItem error:", err);
    return json(500, {
      message: "Server error",
      error: err?.message || String(err),
      stack: err?.stack || "no stack",
    });
  }
};
