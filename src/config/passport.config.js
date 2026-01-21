import passport from "passport";
import local from "passport-local";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";

const LocalStrategy = local.Strategy;

const initializePassport = () => {

  // ===== REGISTER =====
  passport.use(
    "register",
    new LocalStrategy(
      {
        passReqToCallback: true,
        usernameField: "email",
      },
      async (req, email, password, done) => {
        try {
          const { first_name, last_name, age } = req.body;

          const userExists = await User.findOne({ email });
          if (userExists) {
            return done(null, false);
          }

          const hashedPassword = bcrypt.hashSync(password, 10);

          const newUser = {
            first_name,
            last_name,
            email,
            age,
            password: hashedPassword,
          };

          const result = await User.create(newUser);
          return done(null, result);
        } catch (error) {
          return done(error);
        }
      }
    )
  );

  // ===== LOGIN =====
  passport.use(
    "login",
    new LocalStrategy(
      {
        usernameField: "email",
      },
      async (email, password, done) => {
        try {
          const user = await User.findOne({ email });
          if (!user) return done(null, false);

          const isValidPassword = bcrypt.compareSync(
            password,
            user.password
          );

          if (!isValidPassword) return done(null, false);

          return done(null, user);
        } catch (error) {
          return done(error);
        }
      }
    )
  );

  // ===== SERIALIZE =====
  passport.serializeUser((user, done) => {
    done(null, user._id);
  });

  // ===== DESERIALIZE =====
  passport.deserializeUser(async (id, done) => {
    const user = await User.findById(id);
    done(null, user);
  });
};

export default initializePassport;
