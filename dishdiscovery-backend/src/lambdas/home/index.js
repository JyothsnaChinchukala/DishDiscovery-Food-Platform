const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const REGION = process.env.REGION || process.env.AWS_REGION;
const BUCKET = process.env.S3_BUCKET;

const s3 = new S3Client({ region: REGION });

// Minimal JSON responder — CORS is handled by API Gateway
const makeJson = (statusCode, body) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(body),
});

exports.handler = async (event) => {
  try {
    // support both HTTP API v2 and REST authorizer shapes
    const userSub =
      event.requestContext?.authorizer?.jwt?.claims?.sub ||
      event.requestContext?.authorizer?.claims?.sub ||
      null;

    const body = event.body ? JSON.parse(event.body) : {};
    const filename = body.filename;
    const contentType = body.contentType || "application/octet-stream";

    if (!userSub) return makeJson(401, { message: "unauthorized" });
    if (!filename) return makeJson(400, { message: "filename required" });

    const safeName = filename
      .replace(/\s+/g, "_")
      .replace(/[^a-zA-Z0-9._-]/g, "");
    const key = `uploads/chef/${userSub}/${Date.now()}_${safeName}`;

    const putParams = {
      Bucket: BUCKET,
      Key: key,
      ContentType: contentType,
    };

    const uploadUrl = await getSignedUrl(s3, new PutObjectCommand(putParams), {
      expiresIn: 60 * 5,
    });

    console.info("Presign URL:", uploadUrl); // <-- debug log

    const fileUrl = `https://${BUCKET}.s3.${REGION}.amazonaws.com/${encodeURI(
      key
    )}`;

    return makeJson(200, { uploadUrl, key, fileUrl });
  } catch (err) {
    console.error("getUploadUrl error:", err);
    return makeJson(500, { message: "server error", error: err.message });
  }
};
