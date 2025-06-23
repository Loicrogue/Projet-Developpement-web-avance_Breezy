import type { PostType } from './PostType.ts';
import React from 'react';

export type PostsListProps = {
    posts: PostType[]; // adapte PostType à ta définition de post
    filterCondition?: boolean;
    onOpenDetails: (e: React.MouseEvent<HTMLElement>, post: PostType) => void;
    onImageClick: (imageUrl: string) => void;
    onOpenResponse: (post: PostType) => void;
}