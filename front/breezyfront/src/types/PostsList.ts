import type { PostType } from './PostType.ts';
import React from 'react';
import type { UserType } from './UserType.ts';
import type { LinkedUser } from './LinkedUserType.ts';

export type PostsListProps = { 
    posts: PostType[]; // adapte PostType à ta définition de post
    filterCondition?: boolean;
    onOpenDetails: (e: React.MouseEvent<HTMLElement>, post: PostType) => void;
    onImageClick: (imageUrl: string) => void;
    onOpenResponse: (post: PostType) => void;
    onOpenEdit: (post: PostType) => void;
    listSubscribers: UserType[] | undefined;
    connectedUser: UserType | undefined
    handleSubscribe: (e: React.MouseEvent<HTMLButtonElement>, connectedUser: UserType | undefined, creator: LinkedUser) => Promise<void>;
    isResponse?: boolean;
    closeDetailsModal?: () => void;
}