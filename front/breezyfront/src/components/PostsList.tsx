import Post from './postComponent.tsx';
import type { PostsListProps } from '../types/PostsList.ts';
import React from "react" 

export default function PostsList({ posts, filterCondition, onOpenDetails, onImageClick, onOpenResponse, listSubscribers, connectedUser, handleSubscribe}: PostsListProps) {
    return (
        <>
            {posts
                .filter((post) => filterCondition === undefined || post.isPublished !== filterCondition)
                .map((post) => (
                    <Post key={post._id} 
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
                          handleSubscribe={(e: React.MouseEvent<HTMLButtonElement>)=>{handleSubscribe(e, connectedUser, post.creator)}}
                          
                    />
                ))}
        </>
    );
}