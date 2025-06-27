import type { LinkedUser } from "./LinkedUserType";
import React from "react";

export interface convType {
    id_conversation: string
    _id: string;
    lastMessage: string;
    seen: boolean;
    targetUser: LinkedUser;
    onClick?: (e: React.MouseEvent<HTMLElement>) => void;
    ppTargetUser: string;
    isActive: boolean;
}

export interface profilInfos {
    pseudo: string;
    at: string;
    bio: string;
    pp: string;
    nbSubcriber: number;
    nbFollower: number;
    followers: string[];
    conversations: convType[];
}