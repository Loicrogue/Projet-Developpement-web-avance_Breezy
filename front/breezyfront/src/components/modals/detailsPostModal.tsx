import React, { useEffect, type Dispatch, type SetStateAction } from "react";
import type { PostType } from '../../types/PostType';
import Post from "../postComponent";
import { useGetAllChildrenPost } from "../../hooks/useGetAllChildrenPost";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    postType: PostType;
    onOpenResponseModal: () => void;
    setSelectedPost: Dispatch<SetStateAction<PostType | null>>
    backChange: () => void;
};

function DetailsPostModal({isOpen, onClose, postType, onOpenResponseModal, setSelectedPost, backChange }: ModalProps) {
     const { posts, fetchPosts } = useGetAllChildrenPost();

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
                <Post key={postType._id} _id={postType._id} id_parent={postType.id_parent} id_user={postType.id_user} content={postType.content} tags={postType.tags} mentions={postType.mentions} nbLike={postType.nbLike} datePost={postType.datePost} dateLastModif={postType.dateLastModif} isPublished={postType.isPublished} creator={postType.creator} medias={postType.medias} reports={postType.reports} onClick={()=>{}} />
                <div id="listPostResponse">
                    {posts.map((post: PostType) => (
                        <Post key={post._id} _id={post._id} id_parent={post.id_parent} id_user={post.id_user} content={post.content} tags={post.tags} mentions={post.mentions} nbLike={post.nbLike} datePost={post.datePost} dateLastModif={post.dateLastModif} isPublished={post.isPublished} creator={post.creator} medias={post.medias} reports={post.reports} onClick={()=>{setSelectedPost(post)}}/>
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


