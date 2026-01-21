import jwt from "jsonwebtoken";

const PRIVATE_KEY = "coderSecretJWT";

export const generateToken = (user) => {
  return jwt.sign(user, PRIVATE_KEY, { expiresIn: "1h" });
};

export const authToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).send({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, PRIVATE_KEY, (error, credentials) => {
    if (error) {
      return res.status(403).send({ error: "Invalid token" });
    }

    req.user = credentials;
    next();
  });
};
