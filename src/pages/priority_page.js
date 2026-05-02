import React, { useEffect, useState } from "react";
import NotificationCard from "../components/notification_card";
import { get_Notifications } from "../api/notifications";
import { Link } from "react-router-dom";
const get_Priority_Notifications = (info, n = 5) => {
  const priority = {
    Placement: 3,
    Result: 2,
    Event: 1,
  };

  return [...info]
    .sort((a, b) => {
      if (priority[b.Type] !== priority[a.Type]) {
        return priority[b.Type] - priority[a.Type];
      }
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, n);
};

const PriorityPage = ({ token }) => {
  const [info, setData] = useState([]);

  useEffect(() => {
    const load_Data = async () => {
      const res = await get_Notifications(token, {
        limit: 50,
        page: 1,
      });

      setData(res);
    };

    load_Data();
  }, [token]);

  const top = get_Priority_Notifications(info, 10);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Top Priority Notifications</h1>
      <div style={{ marginBottom: "15px" }}>
  <Link to="/">Home</Link> |{" "}
  <Link to="/priority">Top Notifications</Link>
</div>
      {top.map((item) => (
        <NotificationCard key={item.ID} item={item} />
      ))}
    </div>
  );
};

export default PriorityPage;