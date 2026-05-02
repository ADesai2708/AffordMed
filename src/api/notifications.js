import axios from "axios";
import { Log } from "../logging_middleware/logs";

// export const get_Notifications = async (token, params = {}) => {
//   try {
//     const response = await axios.get("/evaluation-service/notifications", {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//       params,
//     });

//     await Log("frontend", "info", "api", "Fetched notifications");

//     return response.data.notifications;
//   } catch (error) {
//     await Log("frontend", "error", "api", "Fail to fetch notifications");
//     return [];
//   }
// };
export const get_Notifications = async (token, type) => {
  try {
    const params = {
      limit: 10,  
      page: 1,
    };

    if (type) {
      params.notification_type = type;
    }

    const res = await axios.get("/evaluation-service/notifications", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params,
    });

    return res.data.notifications;
  } catch (error) {
    return [];
  }
};