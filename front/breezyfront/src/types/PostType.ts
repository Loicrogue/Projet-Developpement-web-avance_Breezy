import type { LinkedUser } from "./LinkedUserType";
import type { Media } from "./MediaType";
import type { Report } from "./ReportType";
import React from "react";
import type { UserType } from "./UserType";

export type PostType = {
    _id: string;
    id_parent: string;
    id_authentication: number;
    content: string;
    isDetail? : boolean;
    tags? : string[];
    mention? : string[]
    nbLike: number;
    datePost: Date;
    dateLastModif: Date;
    isPublished: boolean;
    creator: LinkedUser;
    medias: Media[];
    reports: Report[];
    connectedUser: UserType | undefined;
    isSub: boolean;
    onClick: (e: React.MouseEvent<HTMLDivElement>) => void;
    onImageClick?: (imageUrl: string) => void;
    handleSubscribe: (e: React.MouseEvent<HTMLButtonElement>, connectedUser: UserType | undefined, creator: LinkedUser| undefined) => void;
    onOpenResponse?: () => void;
};
