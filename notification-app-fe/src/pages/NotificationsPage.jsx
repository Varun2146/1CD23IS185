import { useEffect, useState } from "react";
import {
  Alert,
  Badge,
  Box,
  CircularProgress,
  Divider,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { NotificationCard } from "../components/NotificationCard";
import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";
import { Log } from "../api/logger";

export function NotificationsPage() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);

  const {
    notifications,
    loading,
    error,
    totalPages,
  } = useNotifications(page, filter);

  useEffect(() => {
    Log(
      "frontend",
      "info",
      "page",
      "Notifications page loaded"
    );
  }, []);

  const handleFilterChange = (_, value) => {
    if (value) {
      setFilter(value);
      setPage(1);

      Log(
        "frontend",
        "info",
        "component",
        "Filter changed"
      );
    }
  };

  const handlePageChange = (_, value) => {
    setPage(value);

    Log(
      "frontend",
      "info",
      "component",
      "Page changed"
    );
  };

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", p: 3 }}>
      <Stack direction="row" spacing={2} mb={3}>
        <Badge
          badgeContent={notifications.length}
          color="primary"
        >
          <NotificationsIcon />
        </Badge>

        <Typography variant="h5">
          Notifications
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <NotificationFilter
        value={filter}
        onChange={handleFilterChange}
      />

      {loading && (
        <Box textAlign="center" mt={4}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">
          {error}
        </Alert>
      )}

      {!loading &&
        !error &&
        notifications.length === 0 && (
          <Alert severity="info">
            No Notifications Found
          </Alert>
        )}

      {!loading &&
        !error &&
        notifications.length > 0 && (
          <Stack spacing={2}>
            {notifications.map((notification) => (
              <NotificationCard
                key={
                  notification.ID ||
                  notification.id
                }
                notification={notification}
              />
            ))}
          </Stack>
        )}

      {!loading && (
        <Box
          display="flex"
          justifyContent="center"
          mt={4}
        >
          <Pagination
            page={page}
            count={totalPages}
            onChange={handlePageChange}
          />
        </Box>
      )}
    </Box>
  );
}