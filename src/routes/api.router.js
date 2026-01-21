import { Router } from "express";
import { authToken } from "../utils/jwt.js";

const router = Router();

router.get("/current", authToken, (req, res) => {
  res.send({
    status: "success",
    user: req.user,
  });
});

export default router;
