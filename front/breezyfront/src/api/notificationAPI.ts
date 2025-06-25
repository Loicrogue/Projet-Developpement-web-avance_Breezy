import type { NotificationType } from "../types/NotificationType";
import type { NumberNotifResponse } from "../types/NumberNotifResponse";
import client from "../utils/client";

export const getNotificationByIdUserApi = (accessToken: string | null) => client.get<NotificationType[]>(`/notification/getNotificationByIdUser`, {
    headers: {
        Authorization: 'Bearer '+accessToken,
        'Content-Type': 'application/json',
    },
});

export const getNumberNotificationApi = (accessToken: string | null) =>
  client.get<NumberNotifResponse>(`/notification/getNumberNotification`, {
    headers: {
      Authorization: 'Bearer ' + accessToken,
      'Content-Type': 'application/json',
    },
  });
