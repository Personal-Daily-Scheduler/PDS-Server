const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/Users");
const CONFIG = require("../constants/config");

const isFilledString = (value) =>
  typeof value === "string" && value.trim() !== "";

const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body ?? {};

    if (![username, email, password].every(isFilledString)) {
      return res.status(400).json({
        result: false,
        message: "이름, 이메일, 비밀번호를 모두 입력해주세요.",
      });
    }

    const existingCheck = await User.findOne({ email });

    if (existingCheck) {
      return res.status(409).json({
        result: false,
        message: "이미 사용 중인 아이디입니다.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, CONFIG.BCRYPT_FACTOR);

    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ result: true, message: "회원가입에 성공했습니다." });
  } catch (error) {
    console.error(error);

    res.status(500).json({ result: false, message: "내부 서버 오류" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { userId, password } = req.body ?? {};

    if (![userId, password].every(isFilledString)) {
      return res.status(400).json({
        result: false,
        message: "아이디와 비밀번호를 입력해주세요.",
      });
    }

    const user = await User.findOne({ email: userId });
    const isMatch = user && (await bcrypt.compare(password, user.password));

    // 가입된 이메일인지 추측할 수 없도록 실패 메시지를 구분하지 않습니다.
    if (!isMatch) {
      return res.status(401).json({
        result: false,
        message: "아이디 또는 비밀번호가 일치하지 않습니다.",
      });
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      CONFIG.SECRET_KEY,
      { expiresIn: "1h" },
    );

    return res.status(200).json({
      result: true,
      message: "로그인에 성공했습니다.",
      data: {
        token,
        userId: user.email,
        username: user.username,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({ result: false, message: "내부 서버 오류" });
  }
};

module.exports = { registerUser, loginUser };
