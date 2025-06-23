import React, { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { PostType } from '../../types/PostType';
import Post from "../postComponent";
import { useGetAllChildrenPost } from "../../hooks/useGetAllChildrenPost";
import type { UserType } from "../../types/UserType";
import { useDecodeToken } from "../../hooks/useGetDecodeToken";
import type { LinkedUser } from "../../types/LinkedUserType";
import { useGetDataProfile } from "../../hooks/useGetDataProfile";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    postType: PostType;
    onOpenResponseModal: () => void;
    setSelectedPost: Dispatch<SetStateAction<PostType | null>>
    isSub: boolean;
    listSubscribers: UserType[] | undefined;
    backChange: () => void;
    handleSubscribe: (e: React.MouseEvent<HTMLButtonElement>, connectedUser: UserType | undefined, creator: LinkedUser) => void;
};

function DetailsPostModal({isOpen, onClose, postType, onOpenResponseModal, setSelectedPost, backChange, isSub, handleSubscribe, listSubscribers}: ModalProps) {
    const { posts, fetchPosts } = useGetAllChildrenPost();
    const { connectedUser } = useDecodeToken();

    const { responseProfilInfosRegister } = useGetDataProfile();

    if(connectedUser && responseProfilInfosRegister){
        connectedUser.pathProfilPicture = responseProfilInfosRegister.pp;
        connectedUser.pseudo = responseProfilInfosRegister.pseudo;
        connectedUser.at = responseProfilInfosRegister.at;
    }

    useEffect(() => {
        if (isOpen && postType?._id) {
            fetchPosts(postType._id);
        }
    }, [isOpen, postType?._id]);

    if (!isOpen) return null;

    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <div id="buttonClose">
                    <button onClick={backChange}>back</button>
                </div>
                <Post 
                    key={postType._id} 
                    _id={postType._id} 
                    id_parent={postType.id_parent} 
                    id_authentication={postType.id_authentication} 
                    content={postType.content} 
                    tags={postType.tags} 
                    mentions={postType.mentions} 
                    nbLike={postType.nbLike} 
                    datePost={postType.datePost} 
                    dateLastModif={postType.dateLastModif} 
                    isPublished={postType.isPublished} 
                    creator={postType.creator} 
                    medias={postType.medias} 
                    reports={postType.reports}
                    connectedUser={connectedUser} 
                    isSub={isSub}
                    onClick={()=>{}} 
                    handleSubscribe={(e: React.MouseEvent<HTMLButtonElement>)=>{handleSubscribe(e, connectedUser, postType.creator)}}/>
                <div id="listPostResponse">
                    {posts.map((post: PostType) => (
                        <Post 
                            key={post._id} 
                            _id={post._id} 
                            id_parent={post.id_parent} 
                            id_authentication={post.id_authentication} 
                            content={post.content} 
                            tags={post.tags} 
                            mentions={post.mentions} 
                            nbLike={post.nbLike} 
                            datePost={post.datePost} 
                            dateLastModif={post.dateLastModif} 
                            isPublished={post.isPublished} 
                            creator={post.creator} 
                            medias={post.medias} 
                            reports={post.reports}
                            connectedUser={connectedUser} 
                            isSub={listSubscribers?.some((s) => s.id_authentication === post.creator.id_authentication) || false}
                            onClick={()=>{setSelectedPost(post)}}
                            handleSubscribe={(e: React.MouseEvent<HTMLButtonElement>)=>{handleSubscribe(e, connectedUser, post.creator)}}/>
                    ))}
                </div>
                <div id="buttons">
                    <div id="buttonClose">
                        <button onClick={onClose}>close</button>
                    </div>
                    <div id="buttonComment">
                        <button onClick={onOpenResponseModal}>response</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DetailsPostModal


