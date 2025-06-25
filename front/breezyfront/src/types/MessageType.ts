import type { LinkedUser } from "./LinkedUserType";

export type ConvType = {
    lastMessage : string;
    seen : boolean;
    targetUser : LinkedUser
};

export type rawMessageType=  {
    _id: string;
    id_conversation: string;
    content: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    medias?: any[];
    dateLastModif: string;
    dateMessage: string;
    id_user: string;
}
export type messageType = {
    conv:rawMessageType[],
    id_currentUser: string //todo enlever
}