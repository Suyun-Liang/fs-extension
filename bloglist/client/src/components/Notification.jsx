import { Alert } from "@mui/material";
import { useEffect } from "react";
import {
  useNotification,
  useNotificationControls,
} from "../stores/notificationStore";

function Notification() {
  // type:"success"|"error"
  const notification = useNotification();
  const { clearNotification } = useNotificationControls();
  // clear notification
  useEffect(() => {
    if (!notification) return;
    const timer = window.setTimeout(() => {
      clearNotification();
    }, 2000);

    return () => clearTimeout(timer);
  }, [notification, clearNotification]);

  if (!notification) return null;
  return (
    <Alert
      style={{ marginTop: 10, marginBottom: 10 }}
      severity={notification.type}
    >
      {notification.message}
    </Alert>
  );
}

export default Notification;
