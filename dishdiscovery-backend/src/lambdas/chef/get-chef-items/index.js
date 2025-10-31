const { getPool } = require("./db");
const { S3Client, GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const REGION = process.env.REGION || process.env.AWS_REGION || "us-east-1";
const BUCKET = process.env.S3_BUCKET || "dishdiscovery-user-images";

const s3 = new S3Client({ region: REGION });

const json = (statusCode, body) => ({
  statusCode,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

exports.handler = async (event) => {
  try {
    const db = getPool();

    // support HTTP API v2 and REST authorizer shapes
    const userSub =
      event.requestContext?.authorizer?.jwt?.claims?.sub ||
      event.requestContext?.authorizer?.claims?.sub ||
      null;

    if (!userSub) return json(401, { message: "Unauthorized" });

    const query = `
      SELECT id, name, price, type, imageUrl, description, quantity, username
      FROM food
      WHERE user_id = ?
    `;
    const [rows] = await db.execute(query, [userSub]);
    console.info("DB rows for user:", userSub, rows);

    const mapped = await Promise.all(
      rows.map(async (r) => {
        const img = r.imageUrl;
        if (!img) return r;

        // Already a presigned URL (X-Amz-*) -> return as-is
        if (/X-Amz-Algorithm|X-Amz-Signature/i.test(img))
          return { ...r, imageUrl: img };

        // External absolute URL not pointing to our bucket -> return as-is
        if (/^https?:\/\//i.test(img) && !img.includes(`${BUCKET}.s3`))
          return { ...r, imageUrl: img };

        // If it's an absolute S3 URL for our bucket, extract key and strip query
        let key = img;
        try {
          const s3UrlPrefix = new RegExp(
            `^https?://(?:${BUCKET}\\.s3[.-][^/]+\\.amazonaws\\.com)/?`,
            "i"
          );
          if (s3UrlPrefix.test(img)) {
            key = img.replace(s3UrlPrefix, "");
            key = key.split("?")[0];
          }
        } catch (ex) {
          // ignore and fall back to using img as key
          key = img;
        }

        // If key still looks like an absolute URL, avoid presigning and return original
        if (/^https?:\/\//i.test(key)) return { ...r, imageUrl: img };

        // Presign GetObject for resolved key
        try {
          const cmd = new GetObjectCommand({ Bucket: BUCKET, Key: key });
          const signed = await getSignedUrl(s3, cmd, { expiresIn: 60 * 60 }); // 1 hour
          return { ...r, imageUrl: signed };
        } catch (e) {
          console.error("presign error for key:", key, e);
          return { ...r, imageUrl: img };
        }
      })
    );

    return json(200, mapped);
  } catch (err) {
    console.error("getChefItems error:", err);
    return json(500, {
      message: "server error",
      error: err?.message || String(err),
    });
  }
};
