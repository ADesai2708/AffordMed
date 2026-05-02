import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import PriorityPage from "./pages/priority_page";
import NotFound from "./pages/pnf";

import { getAuthToken } from "./api/auth";
import { set_Logger_Token } from "./logging_middleware/logs";

function App() {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initialize_App();
  }, []);

  const initialize_App = async () => {
    try {
      const t = await getAuthToken();
      setToken(t);
      set_Logger_Token(t);
    } catch (error) {
     // cant use console.log()
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Loading...</h2>
      </div>
    );
  }
  if (!token) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Fail</h2>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home token={token} />} />
        <Route path="/priority" element={<PriorityPage token={token} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
