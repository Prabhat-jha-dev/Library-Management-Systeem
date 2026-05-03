import React, { useEffect, useState } from "react";
import axios from "axios";
import "./SystemStatus.css";
import { API_URL } from "../apiBase";

function SystemStatus() {
  const [health, setHealth] = useState(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const response = await axios.get(API_URL + "api/health");
        if (mounted) {
          setHealth(response.data);
        }
      } catch {
        if (mounted) {
          setHealth({
            status: "down",
            db: { connected: false, mode: "unavailable" },
          });
        }
      }
    };

    load();
    const interval = setInterval(load, 15000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  if (!health) {
    return null;
  }

  const liveMode = health?.db?.mode === "database";
  const unreachable = health?.db?.mode === "unavailable";

  return (
    <div className={`system-status ${liveMode ? "live" : "offline"}`}>
      <span className="status-dot" />
      {unreachable
        ? "Backend unreachable"
        : liveMode
        ? "Live DB connected"
        : "Offline data mode"}
    </div>
  );
}

export default SystemStatus;
