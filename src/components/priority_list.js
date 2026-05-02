import React from "react";
import notification_Card from "./notification_card";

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

const Priority_List = ({ info }) => {
  const top = get_Priority_Notifications(info, 5);

  return (
    <div>
      <h2>Top 10 Notifications</h2>
      {top.map((item) => (
        <notificationCard key={item.ID} item={item} />
      ))}
    </div>
  );
};

export default Priority_List;