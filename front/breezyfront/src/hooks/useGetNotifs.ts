import { useEffect, useState } from "react";
import { getNotificationByIdUser, getNumberNotification } from "../services/notificationService";
import type { NotificationType } from "../types/NotificationType";

export function useGetNotifs() {
  const [notifs, setNotifs] = useState<NotificationType[]>();
  
  const fetchPosts = async () => {
    const data: NotificationType[] = await getNotificationByIdUser();
    if(data)
        setNotifs(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return {notifs}; 
}
