import axios from "axios";
import { Log } from "./log";

const BASE_URL = "http://20.207.122.201/evaluation-service";

export const get_Notifications = async (token, params = {}) => {
  try {
    const response = await axios.get(`${BASE_URL}/notifications`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params,
    });

    await Log("frontend", "info", "api", "Fetched notifications");

    return response.data.notifications;
  } catch (error) {
    await Log("frontend", "error", "api", "Fail to fetch notifications");
    return [];
  }
};