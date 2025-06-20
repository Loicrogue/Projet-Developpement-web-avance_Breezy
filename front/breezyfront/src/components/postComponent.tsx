import React, { useEffect, useState } from 'react';
import type { PostType } from '../types/PostType';
import { useTranslation } from 'react-i18next';
import { EllipsisHorizontalIcon, HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import { HeartIcon, ChatBubbleOvalLeftEllipsisIcon } from '@heroicons/react/24/outline';
import dayjs from 'dayjs';
import ModalComponent from './ModalComponent';
import ViewAnotherUserProfil from './modals/viewAnotherUserProfil';
import { searchUsers } from '../services/userService';

const Post: React.FC<PostType> = ({ _id, id_parent, id_user, content, isDetail, nbLike, datePost, dateLastModif, isPublished, creator, medias, reports, onClick }) => {
    const [likedPosts, setLikedPosts] = useState<{ [key: string]: boolean }>({});
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState<number>();
    const [parsedContent, setParsedContent] = useState<{ word: string; id?: number; isUser: boolean }[]>([]);
    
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

    useEffect(() => {
    const processContent = async () => {
        const words = content.split(" ");
        const results: { word: string; id?: number; isUser: boolean }[] = [];

        for (const word of words) {
            if (word.startsWith("@")) {
                const users = await searchUsers(word.slice(1));
                if (users.length == 1 ){
                    const user = users[0];
                    results.push({
                    word,
                    id: user.id, 
                    isUser: true,
                    });
                } else {
                    results.push({ word, isUser: false });
                }
            } else {
                results.push({ word, isUser: false });
            }
        }
        setParsedContent(results);
    };

    processContent();
    }, [content]);

    const displayUserProfil = (id : number) => {
        setIsModalOpen(true);
        setSelectedUserId(id);
    }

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
                <img src={creator && creator.profilPicture ? import.meta.env.VITE_LINK_USER_SERVICE + creator.profilPicture : ''} alt="Profile" className="bg-green-breezy w-16 h-16 min-w-16 min-h-16 rounded-full object-cover" />
                <div className="flex flex-col w-full max-w-4xl relative">
                    <button className="absolute top-0 right-0 p-1 rounded-4xl text-green-breezy hover:bg-green-breezy/10 cursor-pointer transition duration-300">
                        <EllipsisHorizontalIcon className="size-7" />
                    </button>
                    <div className="flex gap-2 items-center">
                        <span className="text-xl font-semibold">{creator.pseudo}</span>
                        <span className="text-sm text-gray-500">{datePostFormatted}</span>
                    </div>
                    <div className="flex items-center mt-1">
                        <span className="text-sm text-gray-500">@{creator.at}</span>
                        <button className="border-green-breezy border-2 rounded-md text-sm cursor-pointer px-3 ms-2 text-green-breezy hover:bg-green-breezy hover:text-white transition duration-300">
                            {t('pages.home.middleBar.flowOfPosts.post.subscribeButton')}
                        </button>
                    </div>
                    <div className="max-w-5xl">
                        <span className="mt-2 text-base break-words whitespace-pre-wrap">
                            {parsedContent.map((item, index) => {
                                if (item.isUser && item.id != null) {
                                return (
                                    <a
                                    key={index}
                                    className="text-blue-600 hover:underline cursor-pointer"
                                    onClick={() => displayUserProfil(item.id!)}
                                    >
                                    {item.word}&nbsp;
                                    </a>
                                );
                                }

                                return item.word + " ";
                            })}
                        </span>
                        {isModalOpen && selectedUserId && isDetail && (
                        <ModalComponent isOpen={isModalOpen} height="70%" width="50%" onClose={() => setIsModalOpen(false)}>
                            <div className="flex justify-center">
                                <span className="text-2xl font-bold"></span>
                            </div>
                            <ViewAnotherUserProfil idUser={selectedUserId} />
                        </ModalComponent>
                )}
                    </div>
                    <div className="flex gap-3">
                        <div className="flex items-center mt-2">
                            <button>
                                <ChatBubbleOvalLeftEllipsisIcon className="text-black hover:text-green-breezy size-6 cursor-pointer" />
                            </button>
                            <span className="ms-1">TODO</span>
                        </div>
                        <div className="flex items-center mt-2">
                            <button onClick={() => toggleLike(_id)} aria-label={likedPosts[_id] ? 'Unlike' : 'Like'} className="focus:outline-none">
                                {likedPosts[_id] ? (
                                    <HeartIconSolid className="text-green-breezy size-6 cursor-pointer" />
                                ) : (
                                    <HeartIcon className="size-6 cursor-pointer text-black hover:text-green-breezy" />
                                )}
                            </button>
                            <span className="ms-1">{nbLike}</span>
                        </div>
                        <div>
                            {medias.map((media) => (
                                <img key={media.pathMedia} src={import.meta.env.VITE_LINK_USER_SERVICE + media.pathMedia} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <span className="border-gray-300 border-1 mt-5" />
        </div>
    );
};

export default Post;
