import { getPool } from "../config/dbLambda.js";
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3 = new S3Client({
  region: process.env.AWS_REGION || process.env.REGION || "us-east-1",
});

const makePresigned = async (val) => {
  if (!val) return null;
  // already a full url
  if (/^https?:\/\//i.test(val)) return val;
  const bucket = process.env.S3_BUCKET;
  if (!bucket) return null;
  try {
    const cmd = new GetObjectCommand({ Bucket: bucket, Key: val });
    return await getSignedUrl(cmd ? s3 : null, cmd, {
      expiresIn: Number(process.env.SIGNED_URL_EXPIRES) || 3600,
    });
  } catch (err) {
    console.error("presign error for key:", val, err);
    return null;
  }
};

export const getFoods = async (req, res) => {
  try {
    const db = getPool();
    const { search } = req.query;

    let sql = `
      SELECT id, name, price, type, imageUrl, description, quantity, username
      FROM food
      WHERE 1=1
    `;
    const params = [];

    if (search) {
      sql += ` AND LOWER(name) LIKE ?`;
      params.push(`%${search.toLowerCase()}%`);
    }

    const [rows] = await db.query(sql, params);

    const items = await Promise.all(
      (rows || []).map(async (r) => ({
        ...r,
        imageUrl: await makePresigned(r.imageUrl),
      }))
    );

    res.status(200).json(items);
  } catch (e) {
    console.error("getFoods error:", e);
    res.status(500).json({ message: "server error", error: e.message });
  }
};
