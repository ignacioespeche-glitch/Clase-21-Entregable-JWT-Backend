import express from "express";
import session from "express-session";
import mongoose from "mongoose";
import MongoStore from "connect-mongo";
import handlebars from "express-handlebars";

import viewsRouter from "./routes/views.router.js";
import sessionsRouter from "./routes/sessions.router.js";
import apiRouter from "./routes/api.router.js";

const app = express();
const PORT = 8080;

// MIDDLEWARES
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HANDLEBARS
app.engine("handlebars", handlebars.engine());
app.set("views", "./src/views");
app.set("view engine", "handlebars");

// MONGODB
mongoose
  .connect(
    "mongodb+srv://coder:coder1234@cluster0.exmsvzw.mongodb.net/coderhouse"
  )
  .then(() => console.log("MongoDB conectado"))
  .catch((err) => console.error(err));

// SESSIONS
app.use(
  session({
    store: MongoStore.create({
      mongoUrl:
        "mongodb+srv://coder:coder1234@cluster0.exmsvzw.mongodb.net/coderhouse",
      ttl: 3600,
    }),
    secret: "coderSecret",
    resave: false,
    saveUninitialized: false,
  })
);

// ROUTERS
app.use("/", viewsRouter);
app.use("/sessions", sessionsRouter);
app.use("/api", apiRouter);

// SERVER
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});



