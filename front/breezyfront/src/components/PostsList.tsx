import Post from './postComponent.tsx';
import type { PostsListProps } from '../types/PostsList.ts';
import React from 'react';

export default function PostsList({ posts, onOpenDetails, onImageClick, onOpenResponse, onOpenEdit, listSubscribers, connectedUser, handleSubscribe, isResponse, closeDetailsModal }: PostsListProps) {
    return (
        <>
            {posts.map((post) => {
                const postElement = (
                    <Post
                        key={post._id}
                        _id={post._id}
                        id_parent={post.id_parent}
                        id_authentication={post.id_authentication}
                        content={post.content}
                        tags={post.tags}
                        nbLike={post.nbLike}
                        datePost={post.datePost}
                        dateLastModif={post.dateLastModif}
                        isPublished={post.isPublished}
                        creator={post.creator}
                        medias={post.medias}
                        reports={post.reports}
                        onClick={(e) => onOpenDetails(e, post)}
                        connectedUser={connectedUser}
                        isSub={listSubscribers?.some((s) => s.id_authentication === post.creator.id_authentication) || false}
                        onImageClick={onImageClick}
                        onOpenResponse={() => onOpenResponse(post)}
                        onOpenEdit={() => onOpenEdit(post)}
                        handleSubscribe={(e: React.MouseEvent<HTMLButtonElement>) => {
                            return handleSubscribe(e, connectedUser, post.creator);
                        }}
                        closeDetailsModal={closeDetailsModal}
                    />
                );

                return isResponse ? (
                    <div key={post._id} className="ml-4 border-l-2 border-gray-300 pl-4 mt-2">
                        {postElement}
                    </div>
                ) : (
                    postElement
                );
            })}
        </>
    );
}
