import axios from "axios";

const BASE_URL = "http://20.207.122.201/evaluation-service";

let TOKEN = "";

export const set_Logger_Token = (token) => {
  TOKEN = token;
};

export const Log = async (stack, level, pkg, message) => {
  try {
    await axios.post(
      `${BASE_URL}/logs`,
      {
        stack,
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );
  } catch (error) {
    // no console log is allowed as per instructions
  }
};