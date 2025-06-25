import React, { useEffect, useRef, useState } from 'react';
import { getProfilInfos, subscribe } from '../services/profilService';
import { createPost, getPaginatedPosts, getPaginatedPostsByUser, getPaginatedPostsSubscribe, searchTags } from '../services/postService';
import { usePostModals } from './usePostModals.ts';

import type { PostType } from '../types/PostType';
import type { FormDataPost } from '../types/FormDataPost';
import type { profilInfos } from '../types/ProfilType.ts';
import { searchUsers } from '../services/userService.ts';
import { useGetDataProfile } from './useGetDataProfile.ts';
import type { UserType } from '../types/UserType.ts';
import type { LinkedUser } from '../types/LinkedUserType.ts';
import { useGetListSubscriber } from './useGetListSubscriber.ts';
import { useDecodeToken } from './useGetDecodeToken.ts';

export function usePostsLogic(options?: { userId?: number }) {
    // ID utilisateur pour filtrer (profil)
    const userId = options?.userId;
    const { connectedUser } = useDecodeToken();
    // Modals
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalOpen2, setIsModalOpen2] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const closeImageModal = () => setSelectedImage(null);
    const [parsedContent, setParsedContent] = useState<{ word: string; id?: number; type: string }[]>([]);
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
        backChange,
        openDetailsModal,
        openResponseModal,
        isModalOpenUser,
        isModalOpenTag,
        selectedUserId,
        selectedTag,
        setisModalOpenUser,
        setisModalOpenTag,
        setSelectedUserId,
        setSelectedTag,
        displayUserProfil,
        displayPostsByTag,
        isIconGrowing,
        setIsIconGrowing,
    } = usePostModals(accessToken);

    // Profil infos
    const { responseProfilInfosRegister, refetchDataProfile } = useGetDataProfile();

    // Posts & pagination
    const [posts, setPosts] = useState<PostType[]>([]);
    const [postsSub, setPostsSub] = useState<PostType[]>([]);
    
    const [loading, setLoading] = useState(false);
    const [before, setBefore] = useState<string | null>(null);
    const [lastId, setLastId] = useState<string | null>(null);
    const [hasMore, setHasMore] = useState(true);

    // Formulaire réponse
    const [formDataResponse, setFormDataResponse] = useState<FormDataPost>({
        content: '',
        image: null,
    });

    // Scroll infini
    const scrollableDivRef = useRef<HTMLDivElement>(null);

    // Réinitialiser pagination si userId change
    useEffect(() => {
        setPosts([]);
        setPostsSub([]);
        setBefore(null);
        setLastId(null);
        setHasMore(true);
    }, [userId]);

    // Choix dynamique de la méthode d’API
    const fetchPage = async () => {
        if (userId === undefined || userId === null) {
            return [];
        }

        if (userId === 0) {
            return getPaginatedPosts(5, before, lastId);
        } else {
            return getPaginatedPostsByUser(userId, 5, before, lastId);
        }
    };

    const fetchPageSub = async () => {
        if(listSubscribers)
            return getPaginatedPostsSubscribe(listSubscribers, 5, before, lastId);  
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

            if (newPosts.length < 5) setHasMore(false);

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

    const loadPostsSub = async () => {
        if (loading || !hasMore) return;
        setLoading(true);

        try {
            const newPosts = await fetchPageSub();
            if(!newPosts) return;
            if (newPosts.length < 5) setHasMore(false);

            if (newPosts.length > 0) {
                const lastPost = newPosts[newPosts.length - 1];
                setBefore(new Date(lastPost.datePost).toISOString());
                setLastId(lastPost._id);
            }

            setPostsSub((prevPosts) => {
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
        if (userId !== undefined) {
            loadPosts().catch(console.error);
        }
    }, [userId]);

    useEffect(() => {
        loadPostsSub().catch(console.error);
    }, []);

    // Scroll infini
    useEffect(() => {
        const handleScroll = () => {
            if (!scrollableDivRef.current || loading || !hasMore) return;
            const { scrollTop, scrollHeight, clientHeight } = scrollableDivRef.current;
            if (scrollHeight - scrollTop <= clientHeight + 100) {
                if(scrollableDivRef.current?.dataset.showabo == "false")
                    loadPosts().catch(console.error);
                else 
                    loadPostsSub().catch(console.error);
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
            console.log(error);
            if (error.response) alert(error.response.data.error);
        }

        setFormDataResponse({ content: '', image: null });
    };

    const processContent = async (content: string) => {
        const words = content.split(' ');
        const results: { word: string; id?: number; type: string }[] = [];

        for (const word of words) {
            if (word.startsWith('@')) {
                const users = await searchUsers(word.slice(1));

                if (users.length == 1) {
                    const user = users[0];
                    results.push({
                        word,
                        id: user.id,
                        type: 'user',
                    });
                } else {
                    results.push({ word, type: 'basic' });
                }
            } else if (word.startsWith('#')) {
                const result = await searchTags(word.slice(1));
                const tags = result.tags;

                if (tags.length == 1) {
                    results.push({
                        word,
                        type: 'tag',
                    });
                } else {
                    results.push({ word, type: 'basic' });
                }
            } else {
                results.push({ word, type: 'basic' });
            }
        }
        setParsedContent(results);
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
        loadPostsSub,
        postsSub,
        handleSubmitResponsePost,
        refetchDataProfile,
        responseProfilInfosRegister,
        handleSubscribe,
        isModalOpenUser,
        isModalOpenTag,
        selectedUserId,
        selectedTag,
        setisModalOpenUser,
        setisModalOpenTag,
        setSelectedUserId,
        setSelectedTag,
        listSubscribers,
        processContent,
        parsedContent,
        displayUserProfil,
        displayPostsByTag,
        isIconGrowing,
        setIsIconGrowing,
    };
}
