import React, { useEffect, useState } from 'react';
import type { PostType } from '../types/PostType';
import { useTranslation } from 'react-i18next';
import { HeartIcon as HeartIconSolid, PencilIcon } from '@heroicons/react/24/solid';
import { HeartIcon, ChatBubbleOvalLeftEllipsisIcon } from '@heroicons/react/24/outline';
import dayjs from 'dayjs';
import ModalComponent from './ModalComponent';
import ViewAnotherUserProfil from './modals/viewAnotherUserProfil';
import ViewPostsFromTag from './modals/viewPostsFromTag';
import { useDecodeToken } from '../hooks/useGetDecodeToken';
import { useGetDataProfile } from '../hooks/useGetDataProfile';
import { getLikeStatus, likePost, searchTags } from '../services/postService';
import { searchUsers } from '../services/userService.ts';

const Post: React.FC<PostType> = ({
    _id,
    id_parent,
    id_authentication,
    content,
    tags,
    nbLike,
    datePost,
    dateLastModif,
    isPublished,
    creator,
    medias,
    reports,
    connectedUser,
    isSub,
    onClick,
    onImageClick,
    onOpenResponse,
    onOpenEdit,
    handleSubscribe,
    closeDetailsModal,
}) => {
    const [likedPosts, setLikedPosts] = useState<{ [key: string]: boolean }>({});
    const [likesCount, setLikesCount] = useState<{ [key: string]: number }>({});

    const user = useDecodeToken();
    
    const { responseProfilInfosRegister } = useGetDataProfile();

    if (connectedUser && responseProfilInfosRegister) {
        connectedUser.pathProfilPicture = responseProfilInfosRegister.pp;
        connectedUser.pseudo = responseProfilInfosRegister.pseudo;
        connectedUser.at = responseProfilInfosRegister.at;
    }

    const userId = String(user.connectedUser?.id_authentication);
    const at = String(user.connectedUser?.at);
    const pseudo = String(user.connectedUser?.pseudo);
    const profilePicture = String(user.connectedUser?.pathProfilPicture);

    const toggleLike = async (postId: string) => {
        const wasLiked = likedPosts[postId] || false;
        const increment = !wasLiked;

        setLikedPosts((prev) => ({ ...prev, [postId]: increment }));
        setLikesCount((prev) => ({
            ...prev,
            [postId]: (prev[postId] || 0) + (increment ? 1 : -1),
        }));

        try {
            const response = (await likePost(postId, userId, increment, at, pseudo, profilePicture)) as {
                nbLike: number;
                likedBy: { id_authentication: string | number; at?: string; pseudo?: string; _id?: string }[];
            };
            // likedBy est un tableau d’utilisateurs qui ont liké le post
            const likedByArray = response.likedBy || [];

            // Vérifier si l’utilisateur connecté est dans ce tableau
            const isLikedByUser = likedByArray.some((likeUser) => likeUser.id_authentication.toString() === userId.toString());

            // Mettre à jour ton state likedPosts avec cette info
            setLikedPosts((prev) => ({ ...prev, [postId]: isLikedByUser }));

            // Mettre à jour le compteur aussi si besoin
            setLikesCount((prev) => ({ ...prev, [postId]: response.nbLike }));
        } catch (error) {
            // rollback en cas d’erreur
            setLikedPosts((prev) => ({ ...prev, [postId]: wasLiked }));
            setLikesCount((prev) => ({
                ...prev,
                [postId]: (prev[postId] || 0) + (increment ? -1 : 1),
            }));
            console.error('Erreur lors du like/unlike :', error);
        }
    };

    const fetchLikeStatus = async () => {
        if (!userId || userId === 'undefined') {
            return;
        }

        try {
            const liked = await getLikeStatus(_id, userId);
            setLikedPosts((prev) => ({ ...prev, [_id]: liked }));
            setLikesCount((prev) => ({ ...prev, [_id]: nbLike }));
        } catch (error) {
            console.error('Erreur récupération like status:', error);
        }
    };

    useEffect(() => {
        fetchLikeStatus().catch(console.error);
    }, [_id, nbLike, userId]);

    const [parsedContent, setParsedContent] = useState<{ word: string; id?: number; type: string }[]>([]);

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

    const [selectedUserId, setSelectedUserId] = useState<number>();
    const [selectedTag, setSelectedTag] = useState<string>();

    const [isModalOpenUser, setisModalOpenUser] = useState(false);
    const [isModalOpenTag, setisModalOpenTag] = useState(false);
    const displayUserProfil = (e: React.MouseEvent<HTMLElement>, id: number) => {
        e.stopPropagation();
        setisModalOpenUser(true);
        setSelectedUserId(id);
    };

    const displayPostsByTag = (e: React.MouseEvent<HTMLElement>, name: string) => {
        e.stopPropagation();
        setisModalOpenTag(true);
        setSelectedTag(name);
    };

    useEffect(() => {
        processContent(content).catch(console.error);
    }, [content]);

    const datePostDayjs = dayjs(datePost);
    const now = dayjs();

    const diffMs = now.diff(datePostDayjs);
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffMs / (1000 * 60));
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));

    let datePostFormatted: string;

    if (diffSec < 60) {
        datePostFormatted = `${diffSec}s`;
    } else if (diffMin < 60) {
        datePostFormatted = `${diffMin}m`;
    } else if (diffHrs < 24) {
        datePostFormatted = `${diffHrs}h`;
    } else {
        datePostFormatted = datePostDayjs.format('DD/MM');
    }

    const { t } = useTranslation();

    return (
        <div id={_id} data-id_parent={id_parent} data-id_authentication={id_authentication} key={_id} className="flex text-breezy m-[1vw] flex-col justify-between p-2 rounded-xl " onClick={onClick}>
            <div className="flex items-start gap-4 cursor-pointer rounded-xl">
                <img
                    src={creator && creator.pathProfilPicture ? import.meta.env.VITE_LINK_USER_SERVICE + creator.pathProfilPicture : ''}
                    alt="Profile"
                    className="bg-green-breezy w-16 h-16 min-w-16 min-h-16 rounded-full object-cover"
                />
                <div className="flex flex-col w-full relative">
                    {/*<button*/}
                    {/*    onClick={(e: React.MouseEvent<HTMLElement>) => {*/}
                    {/*        e.stopPropagation();*/}
                    {/*    }}*/}
                    {/*    className="absolute top-0 right-0 p-1 rounded-4xl text-green-breezy hover:bg-green-breezy/10 cursor-pointer transition duration-300"*/}
                    {/*>*/}
                    {/*    <EllipsisHorizontalIcon className="size-7" />*/}
                    {/*</button>*/}

                    { creator.id_authentication == user.connectedUser?.id_authentication && (<button
                        onClick={(e) => {
                            e.stopPropagation();
                            onOpenEdit?.();
                        }}
                        className="absolute top-0 right-0 p-1 rounded-4xl text-green-breezy hover:bg-green-breezy/10 cursor-pointer transition duration-300"
                        aria-label="Répondre"
                    >
                        <PencilIcon className="size-6" />
                    </button>)}


                    <div className="flex gap-2 items-center">
                        <span className="text-xl font-semibold">{creator.pseudo}</span>
                        <span className="text-sm text-gray-500">{datePostFormatted}</span>
                    </div>
                    <div className="flex items-center mt-1">
                        <span className="text-sm text-gray-500">@{creator.at}</span>
                        {connectedUser && creator && connectedUser.id_authentication !== creator.id_authentication && (
                            <button
                                className="border-green-breezy border-2 rounded-md text-sm cursor-pointer px-3 ms-2 text-green-breezy hover:bg-green-breezy hover:text-white transition duration-300"
                                onClick={(e: React.MouseEvent<HTMLButtonElement>) => handleSubscribe(e, connectedUser, creator)}
                            >
                                {isSub == true && t('pages.home.middleBar.flowOfPosts.post.unsubscribeButton')}
                                {isSub == false && t('pages.home.middleBar.flowOfPosts.post.subscribeButton')}
                            </button>
                        )}
                    </div>
                    <div className="max-w-[90%]">
                        <span className="mt-2 text-base break-words whitespace-pre-wrap">
                            {parsedContent.map((item, index) => {
                                if (item.type == 'user' && item.id != null) {
                                    return (
                                        <a
                                            key={index}
                                            className="text-blue-600 hover:underline cursor-pointer"
                                            onClick={(e: React.MouseEvent<HTMLElement>) => {
                                                e.stopPropagation();
                                                displayUserProfil(e, item.id!);
                                            }}
                                        >
                                            {item.word}&nbsp;
                                        </a>
                                    );
                                }
                                if (item.type == 'tag') {
                                    return (
                                        <a
                                            key={index}
                                            className="text-red-600 hover:underline cursor-pointer"
                                            onClick={(e: React.MouseEvent<HTMLElement>) => {
                                                e.stopPropagation();
                                                displayPostsByTag(e, item.word!);
                                            }}
                                        >
                                            {item.word}&nbsp;
                                        </a>
                                    );
                                }
                                return <span key={index}>{item.word} </span>;
                            })}
                        </span>
                    </div>
                    <div
                        className="mt-3 grid gap-2"
                        style={{
                            gridTemplateColumns: medias.length === 1 ? '1fr' : medias.length === 2 ? '1fr 1fr' : 'repeat(2, 1fr)',
                            gridTemplateRows: medias.length === 3 ? '1fr 1fr' : undefined,
                        }}
                    >
                        {medias.map((media, index) => {
                            const imageUrl = import.meta.env.VITE_LINK_USER_SERVICE + media.pathMedia;
                            const term = media.pathMedia.slice(-3)
                            if(term == "mp4"){
                                return (
                                    <video
                                        key={media.pathMedia}
                                        src={imageUrl}
                                        className={`rounded-xl object-cover w-full cursor-pointer ${
                                            medias.length === 1
                                                ? 'h-[400px]'
                                                : medias.length === 2
                                                ? 'h-[250px]'
                                                : medias.length === 3
                                                ? index === 0
                                                    ? 'col-span-2 h-[250px]'
                                                    : 'h-[125px]'
                                                : 'h-[125px]'
                                        }`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onImageClick?.(imageUrl);
                                        }}
                                        controls
                                        muted
                                        playsInline
                                    />
                                );
                            }else{
                                return (
                                    <img
                                        key={media.pathMedia}
                                        src={imageUrl}
                                        alt={`media-${index}`}
                                        className={`rounded-xl object-cover w-full cursor-pointer ${
                                            medias.length === 1 ? 'h-[400px]' : medias.length === 2 ? 'h-[250px]' : medias.length === 3 ? (index === 0 ? 'col-span-2 h-[250px]' : 'h-[125px]') : 'h-[125px]'
                                        }`}
                                        onClick={(e) => {
                                            e.stopPropagation(); // Ã©vite l'ouverture de DetailsPostModal
                                            onImageClick?.(imageUrl); // appel de la fonction avec l'URL correcte
                                        }}
                                    />
                                );
                            }
                            
                        })}
                    </div>
                    <div className="flex gap-3">
                        <div className="flex items-center mt-2">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onOpenResponse?.();
                                }}
                                aria-label="Répondre"
                            >
                                <ChatBubbleOvalLeftEllipsisIcon className="text-breezy hover:text-green-breezy size-6 cursor-pointer" />
                            </button>
                        </div>
                        <div className="flex items-center mt-2">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleLike(_id).catch(console.error);
                                }}
                                aria-label={likedPosts[_id] ? 'Unlike' : 'Like'}
                                className="focus:outline-none"
                            >
                                {likedPosts[_id] ? (
                                    <HeartIconSolid className="text-green-breezy size-6 cursor-pointer" />
                                ) : (
                                    <HeartIcon className="size-6 cursor-pointer text-breezy hover:text-green-breezy" />
                                )}
                            </button>
                            <span className="ms-1">{likesCount[_id] ?? nbLike}</span>
                        </div>
                        {/*<div className='flex items-center mt-2'>*/}
                        {/*    { creator.id_authentication == user.connectedUser?.id_authentication && (<button*/}
                        {/*        onClick={(e) => {*/}
                        {/*            e.stopPropagation();*/}
                        {/*            onOpenEdit?.();*/}
                        {/*        }}*/}
                        {/*        aria-label="Répondre"*/}
                        {/*    >*/}
                        {/*        <PencilIcon className="text-breezy hover:text-green-breezy size-6 cursor-pointer" />*/}
                        {/*    </button>)}*/}
                        {/*</div>*/}
                    </div>
                </div>
            </div>
            <span className="border-gray-300 border-1 mt-5" />
            {isModalOpenUser && selectedUserId && (
                <ModalComponent
                    isOpen={isModalOpenUser}
                    height="90%"
                    width="50%"
                    onClose={() => {
                        if (closeDetailsModal) closeDetailsModal();
                        setisModalOpenUser(false);
                    }}
                >
                    <div className="flex justify-center">
                        <span className="text-2xl font-bold"></span>
                    </div>
                    <ViewAnotherUserProfil idUser={selectedUserId} />
                </ModalComponent>
            )}

            {isModalOpenTag && selectedTag && (
                <ModalComponent
                    isOpen={isModalOpenTag}
                    height="90%"
                    width="50%"
                    onClose={() => {
                        if (closeDetailsModal) closeDetailsModal();
                        setisModalOpenTag(false);
                    }}
                >
                    <div className="flex justify-center">
                        <span className="text-2xl font-bold"></span>
                    </div>
                    <ViewPostsFromTag name={selectedTag.slice(1)} />
                </ModalComponent>
            )}
        </div>
    );
};

export default Post;
