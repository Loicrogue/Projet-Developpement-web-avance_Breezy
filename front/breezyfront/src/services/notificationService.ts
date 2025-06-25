import { number } from "framer-motion";
import { getNotificationByIdUserApi, getNumberNotificationApi } from "../api/notificationAPI";
import type { NumberNotifResponse } from "../types/NumberNotifResponse";
import type { NotificationType } from "../types/NotificationType";

export async function getNotificationByIdUser(): Promise<NotificationType[]>{
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await getNotificationByIdUserApi(token);
    const data: NotificationType[] = response.data;
    return data;
}

export async function getNumberNotification(): Promise<number> {
  const token = localStorage.getItem('accessToken');
  const response = await getNumberNotificationApi(token);

  const data: NumberNotifResponse = response.data;

  return data.numberNotif;
}
