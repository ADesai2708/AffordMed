import React from "react";

const NotificationCard = ({ item }) => {
  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.type}>{item.Type}</span>
        <span style={styles.time}>
          {new Date(item.Timestamp).toLocaleString()}
        </span>
      </div>

      <p style={styles.message}>{item.Message}</p>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #f29d9d",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    background: "#ffffff",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "14px",
    marginBottom: "6px",
  },
  type: {
    fontWeight: "bold",
    color: "#f17f13",
  },
  time: {
    color: "#120202",
  },
  message: {
    fontSize: "16px",
  },
};

export default NotificationCard;