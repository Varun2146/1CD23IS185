import {
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

export function NotificationCard({ notification }) {
  const type = notification.Type || notification.type;
  const message = notification.Message || notification.message;
  const timestamp = notification.Timestamp || notification.timestamp;

  return (
    <Card elevation={2}>
      <CardContent>
        <Stack spacing={1}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="subtitle1" fontWeight="bold">
              {message}
            </Typography>

            <Chip
              label={type}
              color={
                type === "Placement"
                  ? "success"
                  : type === "Result"
                  ? "warning"
                  : "primary"
              }
              size="small"
            />
          </Stack>

          <Typography variant="caption" color="text.secondary">
            {timestamp}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}