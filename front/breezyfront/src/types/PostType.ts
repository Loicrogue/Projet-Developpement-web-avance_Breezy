import type { LinkedUser } from './LinkedUserType';
import type { Media } from './MediaType';
import type { Report } from './ReportType';
import React from 'react';

export type PostType = {
    _id: string;
    id_parent: string;
    id_user: number;
    content: string;
    tags: string[];
    mentions: string[];
    nbLike: number;
    datePost: Date;
    dateLastModif: Date;
    isPublished: boolean;
    creator: LinkedUser;
    medias: Media[];
    reports: Report[];
    onClick: (e: React.MouseEvent<HTMLDivElement>) => void;
    onImageClick?: (imageUrl: string) => void;
    onOpenResponseModal?: () => void;
};
