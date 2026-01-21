import { Router } from "express";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/jwt.js";

const router = Router();

// ======================
// VISTAS
// ======================
router.get("/login", (req, res) => {
  res.render("login");
});

router.get("/register", (req, res) => {
  res.render("register");
});

router.get("/profile", (req, res) => {
  if (!req.session.user) {
    return res.redirect("/sessions/login");
  }

  res.render("profile", {
    user: req.session.user,
  });
});

// ======================
// REGISTER (SESSION)
// ======================
router.post("/register", async (req, res) => {
  const { first_name, last_name, email, password } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) return res.redirect("/sessions/register");

  const hashedPassword = bcrypt.hashSync(password, 10);

  await User.create({
    first_name,
    last_name,
    email,
    password: hashedPassword,
    role: "user",
  });

  res.redirect("/sessions/login");
});

// ======================
// LOGIN SESSION
// ======================
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.redirect("/sessions/login");

  const isValidPassword = bcrypt.compareSync(password, user.password);
  if (!isValidPassword) return res.redirect("/sessions/login");

  req.session.user = {
    name: user.first_name,
    role: user.role,
  };

  res.redirect("/sessions/profile");
});

// ======================
// LOGIN JWT
// ======================
router.post("/login-jwt", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).send({ error: "Invalid credentials" });
  }

  const isValidPassword = bcrypt.compareSync(password, user.password);
  if (!isValidPassword) {
    return res.status(401).send({ error: "Invalid credentials" });
  }

  const token = generateToken({
    id: user._id,
    email: user.email,
    role: user.role,
  });

  res.send({
    status: "success",
    token,
  });
});

// ======================
// LOGOUT
// ======================
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/sessions/login");
  });
});

export default router;
