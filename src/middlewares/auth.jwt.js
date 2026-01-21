import jwt from "jsonwebtoken";

export const authJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).send({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, "jwtSecret", (error, decoded) => {
    if (error) {
      return res.status(401).send({ error: "Invalid token" });
    }

    req.user = decoded;
    next();
  });
};
