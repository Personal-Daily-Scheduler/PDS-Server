const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");
const logger = require("morgan");
const cookieParser = require("cookie-parser");

const CONFIG = require("../constants/config");

async function expressLoader(app) {
  app.set("trust proxy", CONFIG.TRUST_PROXY_HOPS);
  app.set("view engine", "pug");
  app.set("views", `${__dirname}/../views`);
  app.use(helmet());
  app.use(express.static(path.join(__dirname, "../public")));

  app.use(
    cors({
      origin: CONFIG.CORS_ORIGINS,
      methods: "GET, POST, PUT, DELETE",
      credentials: true,
      optionsSuccessStatus: 200,
    }),
  );
  app.use(logger('dev'));
  app.use(express.json());
  app.use(cookieParser());
  app.use(express.urlencoded({ extended: false }));
}

module.exports = expressLoader;