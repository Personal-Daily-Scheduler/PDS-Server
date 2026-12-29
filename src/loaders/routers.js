const indexRouter = require("../routers/index");
const authRouter = require("../routers/auth");
const usersRouter = require("../routers/users");
const authRateLimiter = require("../middlewares/authRateLimiter");

async function routerLoader(app) {
  app.use("/", indexRouter);
  app.use("/auth", authRateLimiter, authRouter);
  app.use("/users", usersRouter);
}

module.exports = routerLoader;
