import React from 'react';
import type { PostType } from '../types/PostType';
import { ChatBubbleOvalLeftEllipsisIcon, EllipsisHorizontalIcon, HeartIcon } from '@heroicons/react/24/solid';

const Post: React.FC<PostType> = ({ _id, id_parent, id_user, content, tags, mentions, nbLike, datePost, dateLastModif, isPublished, creator, medias, reports, onClick }) => {
    return (
        <div id={_id} data-id_parent={id_parent} data-id_user={id_user} key={_id} className="card" onClick={onClick}>
            <div className="flex items-start gap-4 cursor-pointer rounded-xl">
                <img src={creator && creator.profilPicture ? import.meta.env.VITE_LINK_USER_SERVICE + creator.profilPicture : ''} alt="Profile" className="bg-green-breezy w-16 h-16 min-w-16 min-h-16 rounded-full object-cover" />
                <div className="flex flex-col w-full max-w-4xl relative">
                    <button className="absolute top-0 right-0 p-1 rounded-4xl text-green-breezy hover:bg-green-breezy/10 cursor-pointer transition duration-300">
                        <EllipsisHorizontalIcon className="size-7" />
                    </button>
                    <span className="text-xl font-semibold">{creator.pseudo}</span>
                    <div className="flex items-center mt-1">
                        <span className="text-sm text-gray-500">{creator.at}</span>
                        <button className="border-green-breezy border-2 rounded-md text-sm cursor-pointer px-3 ms-2 text-green-breezy hover:bg-green-breezy hover:text-white transition duration-300">
                            sub
                        </button> 
                    </div>
                    <span className="mt-2 text-base break-words whitespace-pre-wrap">{content}</span>
                    <div className="flex gap-3">
                        <div className="flex items-center mt-2">
                            <button>
                                <ChatBubbleOvalLeftEllipsisIcon className="text-black hover:text-green-breezy size-6 cursor-pointer" />
                            </button>
                            <span className="ms-1">TODO</span>
                        </div>
                        <div className="flex items-center mt-2">
                            <button onClick={() => undefined} className="focus:outline-none">
                                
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


/*
{likedPosts[post._id] ? (
    <HeartIconSolid className="text-green-breezy size-6 cursor-pointer" />
) : (
    <HeartIcon className="size-6 cursor-pointer text-black hover:text-green-breezy" />
)}
        */

/*

  <div className="mb-5">
            <section id={_id} data-id_parent={id_parent} data-id_user={id_user} className="bg-white border border-green-breezy rounded-xl p-2 w-75" onClick={onClick}>
                <div>
                    <div>
                        <div className='img'>
                            img
                        </div>
                        <h2> {creator.pseudo} </h2>    
                        <h4> {datePost.toString()} </h4>
                    </div>
                    
                    <h4> {creator.at} </h4>
                    <button> subscribe </button>
                </div>
                <div className='content'>
                    {content}
                </div>
                
            </section>
        </div>
        */