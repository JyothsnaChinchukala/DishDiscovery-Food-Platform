const { getPool } = require("./db");

const json = (statusCode, body) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
  },
  body: JSON.stringify(body),
});

const extractS3Key = (val) => {
  if (!val || typeof val !== "string") return null;
  try {
    if (!/^https?:\/\//i.test(val)) return val; // already a key
    const url = new URL(val);
    return url.pathname.replace(/^\/+/, "").split("?")[0];
  } catch (e) {
    return val;
  }
};

exports.handler = async (event) => {
  try {
    const db = getPool();
    const userSub = event.requestContext?.authorizer?.jwt?.claims?.sub;
    if (!userSub) return json(401, { message: "Unauthorized" });

    const { id } = event.pathParameters || {};
    if (!id) return json(400, { message: "Missing item id" });

    // fetch existing item (and image key if any)
    const [rows] = await db.execute(
      `SELECT imageUrl FROM food WHERE id = ? AND user_id = ?`,
      [id, userSub]
    );
    if (!rows || rows.length === 0)
      return json(404, { message: "Item not found or not yours" });

    const imageUrl = rows[0].imageUrl || null;

    // Optionally delete from S3 if enabled
    if (process.env.DELETE_S3_ON_REMOVE === "true" && imageUrl) {
      const key = extractS3Key(imageUrl);
      if (key) {
        try {
          // require dynamically so lambda works without the package if you don't need S3 deletion
          const {
            S3Client,
            DeleteObjectCommand,
          } = require("@aws-sdk/client-s3");
          const s3 = new S3Client({
            region: process.env.AWS_REGION || "us-east-1",
          });
          await s3.send(
            new DeleteObjectCommand({ Bucket: process.env.S3_BUCKET, Key: key })
          );
        } catch (s3err) {
          console.error("S3 delete failed (continuing):", s3err);
          // continue — we still remove DB row even if S3 delete failed
        }
      }
    }

    // delete DB row
    const [result] = await db.execute(
      `DELETE FROM food WHERE id = ? AND user_id = ?`,
      [id, userSub]
    );
    if (result.affectedRows === 0)
      return json(404, { message: "Item not found or not yours" });

    return json(200, { message: "Item deleted successfully" });
  } catch (err) {
    console.error("deleteChefItem error:", err);
    return json(500, { message: "server error", error: err.message });
  }
};
