import type { LinkedUser } from "./LinkedUserType";

export type ConvType = {
    lastMessage : string;
    seen : boolean;
    targetUser : LinkedUser
};

export type messageType = {
    conv:{
        _id: string;
        id_conversation: string;
        content: string
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        medias?: any[];
        dateLastModif: string;
        dateMessage: string;
        id_user: string;
    }[],
    id_currentUser: string //todo enlever
}