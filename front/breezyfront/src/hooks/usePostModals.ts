import React, { useState } from 'react';
import type { PostType } from '../types/PostType';
import { findPostById } from '../services/postService';

export const usePostModals = (accessToken: string | null) => {
    const [selectedPost, setSelectedPost] = useState<PostType | null>(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [isResponseModalOpen, setIsResponseModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isModalOpenUser, setisModalOpenUser] = useState(false);
    const [isModalOpenTag, setisModalOpenTag] = useState(false);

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

    const openEditModal = (post?: PostType) => {
        if (post ) {
            setSelectedPost(post);
        }
        setIsDetailsModalOpen(false);
        setIsEditModalOpen(true);
    }

    return {
        selectedPost,
        setSelectedPost,
        isDetailsModalOpen,
        setIsDetailsModalOpen,
        isResponseModalOpen,
        setIsResponseModalOpen,
        isEditModalOpen, 
        setIsEditModalOpen,
        backChange,
        openDetailsModal,
        openResponseModal,
        openEditModal,
        isModalOpenUser,
        isModalOpenTag,
        setisModalOpenUser,
        setisModalOpenTag,
        isIconGrowing,
        setIsIconGrowing
    };
};
