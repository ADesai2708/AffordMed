import React, { useEffect, useState } from "react";
import NotificationCard from "../components/notification_card";
import FilterBar from "../components/filter_bar";
import { get_Notifications } from "../api/notifications";
import { Link } from "react-router-dom";
const Home = ({ token }) => {
  const [data, setData] = useState([]);
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      const res = await get_Notifications(token, {
        limit: 10,
        page: 1,
        notification_type: type || undefined,
      });

      setData(res);
      setLoading(false);
    };

    loadData();
  }, [token, type]);

  
  return (
    <div style={{ padding: "20px" }}>
      <h1>Notifications</h1>
       <div style={{ marginBottom: "15px" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/priority">Top Notifications</Link>
      </div>
      <FilterBar setType={setType} />

      {loading ? (
        <p>Loading...</p>
      ) : (
        data.map((item) => (
          <NotificationCard key={item.ID} item={item} />
        ))
      )}
    </div>
  );
};

export default Home;