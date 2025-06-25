import { useEffect, useState } from "react";
import { getNumberNotification } from "../services/notificationService";

export function useNotifNbChecker() {
  const [nbNotif, setNbNotif] = useState<number>();
  
  const fetchPosts = async () => {
    const data: number = await getNumberNotification();
    if(data)
        setNbNotif(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return {nbNotif}; 
}
