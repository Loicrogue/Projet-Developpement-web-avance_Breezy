import React, { useEffect, useRef, useState } from 'react';
import { subscribe } from '../services/profilService';
import { createPost, getPaginatedPosts, getPaginatedPostsByUser, getPaginatedPostsSubscribe, searchTags } from '../services/postService';
import { usePostModals } from './usePostModals.ts';

import type { PostType } from '../types/PostType';
import type { FormDataEdit, FormDataPost } from '../types/FormDataPost';
import { useGetDataProfile } from './useGetDataProfile.ts';
import type { UserType } from '../types/UserType.ts';
import type { LinkedUser } from '../types/LinkedUserType.ts';
import { useGetListSubscriber } from './useGetListSubscriber.ts';
import { useDecodeToken } from './useGetDecodeToken.ts';

export function usePostsLogic(options?: { userId?: number; showAbonnes?: boolean; tags?: boolean; tagName?: string }) {
    // ID utilisateur pour filtrer (profil)
    const userId = options?.userId;
    const showAbonnes = options?.showAbonnes;
    const tags = options?.tags;
    const tagName = options?.tagName;
    const { connectedUser } = useDecodeToken();

    // Modals
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalOpen2, setIsModalOpen2] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const closeImageModal = () => setSelectedImage(null);

    // Token
    const accessToken: string | null = localStorage.getItem('accessToken');
    const { listSubscribers, refetchListSubscribers } = useGetListSubscriber(connectedUser?.id_authentication);
    const {
        selectedPost,
        setSelectedPost,
        isDetailsModalOpen,
        setIsDetailsModalOpen,
        isResponseModalOpen,
        setIsResponseModalOpen,
        setIsEditModalOpen,
        isEditModalOpen,
        backChange,
        openDetailsModal,
        openResponseModal,
        openEditModal,
        isModalOpenUser,
        isModalOpenTag,
        setisModalOpenUser,
        setisModalOpenTag,
        isIconGrowing,
        setIsIconGrowing,
    } = usePostModals(accessToken);

    // Profil infos
    const { responseProfilInfosRegister, refetchDataProfile } = useGetDataProfile();

    // Posts & pagination
    const [posts, setPosts] = useState<PostType[]>([]);
    const [loading, setLoading] = useState(false);
    const [before, setBefore] = useState<string | null>(null);
    const [lastId, setLastId] = useState<string | null>(null);
    const [hasMore, setHasMore] = useState(true);

    // Formulaire réponse
    const [formDataResponse, setFormDataResponse] = useState<FormDataPost>({
        content: '',
        image: null,
    });

    const [formDataEdit, setFormDataEdit] = useState<FormDataEdit>({
        isOldImage: false,
        content: '',
        image: null,
        id: null
    });

    // Scroll infini
    const scrollableDivRef = useRef<HTMLDivElement>(null);

    const closeDetailsModal = () => {
        console.log('closeDetailsModal');
        refetchDataProfile().then(console.error);
        refetchListSubscribers().then(console.error);
    };

    // Réinitialiser pagination si userId change
    useEffect(() => {
        setPosts([]);
        setBefore(null);
        setLastId(null);
        setHasMore(true);
    }, [userId, showAbonnes, tags]);

    // Choix dynamique de la méthode d’API
    const fetchPage = async () => {
        if (userId === undefined || userId === null) {
            return [];
        }

        if (showAbonnes == false) {
            if (userId === 0) {
                return getPaginatedPosts(8, before, lastId);
            } else {
                return getPaginatedPostsByUser(userId, 8, before, lastId);
            }
        } else if (showAbonnes == true) {
            if (listSubscribers) {
                return getPaginatedPostsSubscribe(listSubscribers, 8, before, lastId);
            } else {
                return [];
            }
        } else if (tags === true && tagName) {
            try {
                console.log('searchTags');
                const result = await searchTags(tagName);
                return result.posts;
            } catch (err) {
                console.error('Erreur dans fetchPage (tags):', err);
                return [];
            }
        } else {
            return [];
        }
    };

    const handleSubscribe = async (e: React.MouseEvent<HTMLButtonElement>, connectedUser: UserType | undefined, creator: LinkedUser | undefined) => {
        e.stopPropagation();
        await subscribe(connectedUser, creator);
        await refetchDataProfile();
        await refetchListSubscribers();
    };

    // Chargement paginé des posts
    const loadPosts = async () => {
        if (loading || !hasMore || userId === undefined) return;

        setLoading(true);

        try {
            const newPosts = await fetchPage();

            if (newPosts.length < 8) setHasMore(false);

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
        if (userId !== undefined && (!showAbonnes || (showAbonnes && listSubscribers))) {
            loadPosts().catch(console.error);
        }
    }, [userId, showAbonnes, tags]);

    // Scroll infini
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

    const resetPagination = () => {
        setPosts([]);
        setBefore(null);
        setLastId(null);
        setHasMore(true);
    };

    // Soumission réponse
    const handleSubmitResponsePost = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            if (!accessToken || !selectedPost) return;

            await createPost(selectedPost._id, formDataResponse.content, formDataResponse.image, accessToken);

            setIsResponseModalOpen(false);
            setIsDetailsModalOpen(true);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            if (error.response) alert(error.response.data.error);
        }

        setFormDataResponse({ content: '', image: null });
    };

    const handleSubmitEditPost = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            if (!accessToken || !selectedPost) return;

            await createPost(selectedPost._id, formDataResponse.content, formDataResponse.image, accessToken);

            setIsEditModalOpen(false);
            setIsDetailsModalOpen(true);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            if (error.response) alert(error.response.data.error);
        }

        setFormDataResponse({ content: '', image: null });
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
        setIsEditModalOpen,
        isEditModalOpen,
        setIsResponseModalOpen,
        backChange,
        openDetailsModal,
        openResponseModal,
        openEditModal,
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
        formDataEdit,
        setFormDataEdit,
        loadPosts,
        scrollableDivRef,
        handleSubmitResponsePost,
        refetchDataProfile,
        responseProfilInfosRegister,
        handleSubscribe,
        isModalOpenUser,
        isModalOpenTag,
        setisModalOpenUser,
        setisModalOpenTag,
        listSubscribers,
        isIconGrowing,
        setIsIconGrowing,
        resetPagination,
        closeDetailsModal,
    };
}
