import React, { useEffect, useRef, useState } from 'react';
import { getProfilInfos } from '../services/profilService';
import { createPost, getPaginatedPosts } from '../services/postService';
import { usePostModals } from './usePostModals.ts';

import type { PostType } from '../types/PostType';
import type { FormDataPost } from '../types/FormDataPost';
import type { profilInfos } from '../types/ProfilType.ts';

export function usePostsLogic() {
    // États modaux
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalOpen2, setIsModalOpen2] = useState(false);

    // Image sélectionnée (modal image)
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const closeImageModal = () => setSelectedImage(null);

    // Token
    const accessToken: string | null = localStorage.getItem('accessToken');

    const { selectedPost, setSelectedPost, isDetailsModalOpen, setIsDetailsModalOpen, isResponseModalOpen, setIsResponseModalOpen, backChange, openDetailsModal, openResponseModal } =
        usePostModals(accessToken);

    const [responseProfilInfosRegister, setProfilInfos] = useState<profilInfos | null>(null);

    // Posts
    const [posts, setPosts] = useState<PostType[]>([]);
    const [loading, setLoading] = useState(false);
    const [before, setBefore] = useState<string | null>(null);
    const [hasMore, setHasMore] = useState(true);
    const [lastId, setLastId] = useState<string | null>(null);

    const [formDataResponse, setFormDataResponse] = useState<FormDataPost>({
        content: '',
        image: null,
    });

    // Référence pour le scroll infini
    const scrollableDivRef = useRef<HTMLDivElement>(null);

    // Chargement des posts
    const loadPosts = async () => {
        if (loading || !hasMore) return;
        setLoading(true);
        try {
            const newPosts = await getPaginatedPosts(5, before, lastId);

            if (newPosts.length < 5) {
                setHasMore(false);
            }

            if (newPosts.length > 0) {
                const lastPost = newPosts[newPosts.length - 1];

                setBefore(new Date(lastPost.datePost).toISOString());
                setLastId(lastPost._id);
            }

            setPosts((prevPosts) => {
                const newUniquePosts = newPosts.filter((post) => !prevPosts.some((p) => p._id === post._id));
                return [...prevPosts, ...newUniquePosts];
            });
        } catch (error) {
            console.error('Erreur lors du chargement des posts paginés :', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPosts().catch(console.error);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            if (!scrollableDivRef.current || loading || !hasMore) return;

            const { scrollTop, scrollHeight, clientHeight } = scrollableDivRef.current;
            if (scrollHeight - scrollTop <= clientHeight + 100) {
                loadPosts().catch(console.error);
            }
        };

        const currentDiv = scrollableDivRef.current;
        if (currentDiv) {
            currentDiv.addEventListener('scroll', handleScroll);
        }
        return () => {
            if (currentDiv) {
                currentDiv.removeEventListener('scroll', handleScroll);
            }
        };
    }, [loading, hasMore, before]);

    const handleSubmitResponsePost = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            if (!accessToken) return;
            if (selectedPost) {
                await createPost(selectedPost._id, formDataResponse.content, formDataResponse.image, accessToken);
                setIsResponseModalOpen(false);
                setIsDetailsModalOpen(true);
            }
        } catch (error: any) {
            console.log(error);
            if (error.response) alert(error.response.data.error);
        }
        setFormDataResponse({ content: '', image: null });
    };

    // Exemple fetchData qui peut être utilisé côté Profil
    const fetchData = async () => {
        try {
            const data = await getProfilInfos();
            setProfilInfos(data ?? null);
            return data;
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
            setProfilInfos(null);
            return null;
        }
    };

    return {
        isModalOpen,
        setIsModalOpen,
        isModalOpen2,
        setIsModalOpen2,
        selectedImage,
        setSelectedImage,
        closeImageModal,
        accessToken,
        selectedPost,
        setSelectedPost,
        isDetailsModalOpen,
        setIsDetailsModalOpen,
        isResponseModalOpen,
        setIsResponseModalOpen,
        backChange,
        openDetailsModal,
        openResponseModal,
        posts,
        setPosts,
        loading,
        setLoading,
        before,
        setBefore,
        hasMore,
        setHasMore,
        lastId,
        setLastId,
        formDataResponse,
        setFormDataResponse,
        loadPosts,
        scrollableDivRef,
        handleSubmitResponsePost,
        fetchData,
        responseProfilInfosRegister
    };
}
