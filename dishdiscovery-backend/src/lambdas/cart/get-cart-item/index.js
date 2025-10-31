const { getPool } = require("./db");
const { S3Client, GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const s3 = new S3Client({ region: process.env.AWS_REGION || "us-east-1" });

const makePresigned = async (val) => {
  if (!val) return null;
  if (/^https?:\/\//i.test(val)) return val; // already a full URL
  const bucket = process.env.S3_BUCKET;
  if (!bucket) return null;
  const cmd = new GetObjectCommand({ Bucket: bucket, Key: val });
  return await getSignedUrl(s3, cmd, {
    expiresIn: Number(process.env.SIGNED_URL_EXPIRES) || 3600,
  });
};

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

    const db = getPool();
    const [rows] = await db.execute(
      `SELECT c.id, c.food_id, c.quantity, f.name, f.price, f.imageUrl
       FROM cart c
       JOIN food f ON f.id = c.food_id
       WHERE c.user_id = ?`,
      [userSub]
    );

    const items = await Promise.all(
      (rows || []).map(async (r) => ({
        ...r,
        imageUrl: await makePresigned(r.imageUrl),
      }))
    );

    return json(200, items);
  } catch (err) {
    console.error("getCartItems error:", err);
    return json(500, { message: "server error", error: err.message });
  }
};
