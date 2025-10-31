import jwt from "jsonwebtoken";
import jwksClient from "jwks-rsa";

const client = jwksClient({
  jwksUri: `https://cognito-idp.us-east-1.amazonaws.com/us-east-1_vaA8Xcm3g/.well-known/jwks.json`,
});

function getKey(header, callback) {
  client.getSigningKey(header.kid, (err, key) => {
    const signingKey = key.getPublicKey();
    callback(null, signingKey);
  });
}

// Middleware to verify Cognito token
const userAuthenticator = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });

  jwt.verify(token, getKey, {}, (err, payload) => {
    if (err) return res.status(401).json({ message: "Invalid token" });
    req.user = payload; // contains sub, email, username
    next();
  });
};

export default userAuthenticator;
