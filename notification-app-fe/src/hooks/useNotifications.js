import { useEffect, useState } from "react";
import { fetchNotifications } from "../api/notifications";
import { Log } from "../api/logger";

export function useNotifications(page, filter) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadNotifications();
  }, [page, filter]);

  async function loadNotifications() {
    try {
      setLoading(true);

      const data = await fetchNotifications(page, 10, filter);

      setNotifications(data.notifications || []);
      setTotalPages(data.totalPages || 1);

      await Log(
        "frontend",
        "info",
        "api",
        "Notifications fetched successfully"
      );
    } catch (err) {
      setError(err.message);

      await Log(
        "frontend",
        "error",
        "api",
        err.message
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    notifications,
    totalPages,
    loading,
    error,
  };
}