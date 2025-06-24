import React, { useState } from 'react';
import type { PostType } from '../types/PostType';
import { findPostById } from '../services/postService';

export const usePostModals = (accessToken: string | null) => {
    const [selectedPost, setSelectedPost] = useState<PostType | null>(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [isResponseModalOpen, setIsResponseModalOpen] = useState(false);
    const [isModalOpenUser, setisModalOpenUser] = useState(false);
    const [isModalOpenTag, setisModalOpenTag] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState<number>();
    const [selectedTag, setSelectedTag] = useState<string>();

    const [isIconGrowing, setIsIconGrowing] = useState(false);

    const backChange = async () => {
        if (selectedPost) {
            if (!accessToken) return;
            const parentPost = await findPostById(accessToken, selectedPost.id_parent);
            setSelectedPost(parentPost);
        } else {
            setIsDetailsModalOpen(false);
        }
    };

    const openDetailsModal = (e: React.MouseEvent<HTMLElement>, post: PostType) => {
        e.stopPropagation();
        setSelectedPost(post);
        setIsDetailsModalOpen(true);
    };

    const openResponseModal = (post?: PostType) => {
        if (post) {
            setSelectedPost(post);
        }
        setIsDetailsModalOpen(false);
        setIsResponseModalOpen(true);
    };

    const displayUserProfil = (e: React.MouseEvent<HTMLElement>, id : number) => {
        e.stopPropagation();
        setisModalOpenUser(true);
        setSelectedUserId(id);
    }
    const displayPostsByTag = (e: React.MouseEvent<HTMLElement>, name : string) => {
        e.stopPropagation();
        setisModalOpenTag(true);
        setSelectedTag(name);
    }

    return {
        selectedPost,
        setSelectedPost,
        isDetailsModalOpen,
        setIsDetailsModalOpen,
        isResponseModalOpen,
        setIsResponseModalOpen,
        backChange,
        openDetailsModal,
        openResponseModal,
        displayUserProfil, 
        displayPostsByTag,
        isModalOpenUser,
        isModalOpenTag,
        selectedUserId,
        selectedTag,
        setisModalOpenUser,
        setisModalOpenTag,
        setSelectedUserId,
        setSelectedTag,
        isIconGrowing,
        setIsIconGrowing
    };
};
