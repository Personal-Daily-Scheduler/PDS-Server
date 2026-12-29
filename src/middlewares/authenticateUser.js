const jwt = require("jsonwebtoken");

const CONFIG = require("../constants/config");

const authenticateUser = (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || "").split(" ");

  if (scheme !== "Bearer" || !token) {
    return res
      .status(401)
      .json({ result: false, message: "로그인이 필요합니다." });
  }

  let payload;

  try {
    payload = jwt.verify(token, CONFIG.SECRET_KEY, { algorithms: ["HS256"] });

    if (!payload.email) {
      throw new Error("email claim missing");
    }
  } catch (error) {
    return res.status(401).json({
      result: false,
      message: "로그인이 만료되었거나 유효하지 않은 토큰입니다.",
    });
  }

  // URL의 userId는 User 문서의 _id가 아니라 이메일입니다.
  if (payload.email !== req.params.userId) {
    return res
      .status(403)
      .json({ result: false, message: "접근 권한이 없습니다." });
  }

  return next();
};

module.exports = authenticateUser;
