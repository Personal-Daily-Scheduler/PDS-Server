const mongoose = require("mongoose");

const CONFIG = require("../constants/config");

// 쿼리 조건에 $ne 같은 연산자가 주입되는 것을 막습니다.
mongoose.set("sanitizeFilter", true);

const mongooseLoader = async () => {
  try {
    await mongoose.connect(CONFIG.MONGODB_ENDPOINT);
  } catch (error) {
    console.error(error);
  }
}

module.exports = mongooseLoader;
