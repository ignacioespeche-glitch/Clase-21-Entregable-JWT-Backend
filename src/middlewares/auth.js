export const auth = (req, res, next) => {
  if (!req.session.user) {
    return res.redirect("/");
  }
  next();
};
export const authRole = (role) => {
  return (req, res, next) => {
    if (!req.session.user) {
      return res.redirect("/");
    }

    if (req.session.user.role !== role) {
      return res.status(403).send("No tenés permisos");
    }

    next();
  };
};
