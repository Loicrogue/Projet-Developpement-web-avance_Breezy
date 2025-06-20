import React, { useState } from 'react';
import type { PostType } from '../types/PostType';
import { useTranslation } from 'react-i18next';
import { EllipsisHorizontalIcon, HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import { HeartIcon, ChatBubbleOvalLeftEllipsisIcon } from '@heroicons/react/24/outline';
import dayjs from 'dayjs';

const Post: React.FC<PostType> = ({
    _id,
    id_parent,
    id_user,
    content,
    tags,
    mentions,
    nbLike,
    datePost,
    dateLastModif,
    isPublished,
    creator,
    medias,
    reports,
    onClick,
    onImageClick,
    onOpenResponseModal,
}) => {
    const [likedPosts, setLikedPosts] = useState<{ [key: string]: boolean }>({});
    const toggleLike = (postId: string) => {
        setLikedPosts((prev) => ({
            ...prev,
            [postId]: !prev[postId],
        }));
    };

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
        <div id={_id} data-id_parent={id_parent} data-id_user={id_user} key={_id} className="flex text-breezy m-[1vw] flex-col justify-between p-2 rounded-xl " onClick={onClick}>
            <div className="flex items-start gap-4 cursor-pointer rounded-xl">
                <img
                    src={creator && creator.profilPicture ? import.meta.env.VITE_LINK_USER_SERVICE + creator.profilPicture : ''}
                    alt="Profile"
                    className="bg-green-breezy w-16 h-16 min-w-16 min-h-16 rounded-full object-cover"
                    onClick={(e) => e.stopPropagation()}
                />
                <div className="flex flex-col w-full max-w-4xl relative">
                    <button
                        className="absolute top-0 right-0 p-1 rounded-4xl text-green-breezy hover:bg-green-breezy/10 cursor-pointer transition duration-300"
                        onClick={(e) => {
                            e.stopPropagation();
                        }}
                    >
                        <EllipsisHorizontalIcon className="size-7" />
                    </button>
                    <div className="flex gap-2 items-center">
                        <span className="text-xl font-semibold">{creator.pseudo}</span>
                        <span className="text-sm text-gray-500">{datePostFormatted}</span>
                    </div>
                    <div className="flex items-center mt-1">
                        <span className="text-sm text-gray-500">@{creator.at}</span>
                        <button
                            className="border-green-breezy border-2 rounded-md text-sm cursor-pointer px-3 ms-2 text-green-breezy hover:bg-green-breezy hover:text-white transition duration-300"
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                        >
                            {t('pages.home.middleBar.flowOfPosts.post.subscribeButton')}
                        </button>
                    </div>
                    <div className="max-w-5xl">
                        <span className="mt-2 text-base break-words whitespace-pre-wrap">{content}</span>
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

                            return (
                                <img
                                    key={media.pathMedia}
                                    src={imageUrl}
                                    alt={`media-${index}`}
                                    className={`rounded-xl object-cover w-full cursor-pointer ${
                                        medias.length === 1 ? 'h-[400px]' : medias.length === 2 ? 'h-[250px]' : medias.length === 3 ? (index === 0 ? 'col-span-2 h-[250px]' : 'h-[125px]') : 'h-[125px]'
                                    }`}
                                    onClick={(e) => {
                                        e.stopPropagation(); // évite l'ouverture de DetailsPostModal
                                        onImageClick?.(imageUrl); // appel de la fonction avec l'URL correcte
                                    }}
                                />
                            );
                        })}
                    </div>
                    <div className="flex gap-3">
                        <div className="flex items-center mt-2">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onOpenResponseModal?.();
                                }}
                            >
                                <ChatBubbleOvalLeftEllipsisIcon className="text-black hover:text-green-breezy size-6 cursor-pointer" />
                            </button>
                            <span className="ms-1">TODO</span>
                        </div>
                        <div className="flex items-center mt-2">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleLike(_id);
                                }}
                                aria-label={likedPosts[_id] ? 'Unlike' : 'Like'}
                                className="focus:outline-none"
                            >
                                {likedPosts[_id] ? (
                                    <HeartIconSolid className="text-green-breezy size-6 cursor-pointer" />
                                ) : (
                                    <HeartIcon className="size-6 cursor-pointer text-black hover:text-green-breezy" />
                                )}
                            </button>
                            <span className="ms-1">{nbLike}</span>
                        </div>
                    </div>
                </div>
            </div>
            <span className="border-gray-300 border-1 mt-5" />
        </div>
    );
};

export default Post;
