import type { LinkedUser } from "./LinkedUserType";

export type ConvType = {
    lastMessage : string;
    seen : boolean;
    targetUser : LinkedUser
};