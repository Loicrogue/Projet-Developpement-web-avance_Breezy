import type { Media } from "./MediaType";
import type { Report } from "./ReportType";

export type Post = {
    _id: string;
    id_parent: number;
    id_user: number;
    content: string;
    tags: string[];
    mentions: string[];
    nbLike: number;
    datePost: Date;
    dateLastModif: Date;
    isPublished: boolean;
    medias: Media[];
    reports: Report[];
};