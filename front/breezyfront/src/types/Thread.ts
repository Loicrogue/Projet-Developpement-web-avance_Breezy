import type { PostType } from './PostType';
import type { Dispatch, SetStateAction } from 'react';

export type ThreadProps = {
    post: PostType;
    childrenPosts?: PostType[];
    allPosts: PostType[];
    setSelectedPost: Dispatch<SetStateAction<PostType | null>>;
    onOpenResponseModal: () => void;
    openImageModal: (url: string) => void;
};