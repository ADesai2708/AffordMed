import axios from "axios";

let TOKEN = "";

export const set_Logger_Token = (token) => {
  TOKEN = token;
};

export const Log = async (stack, level, pkg, message) => {
  try {
    await axios.post(
      "/evaluation-service/logs",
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