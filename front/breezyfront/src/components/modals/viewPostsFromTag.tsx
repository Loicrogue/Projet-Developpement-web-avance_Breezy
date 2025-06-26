import { useCheckValidateJWT } from '../../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../../hooks/useCheckIfFirstLogin';
import { useState, useEffect } from 'react';
import type { PostType } from '../../types/PostType';
import React from 'react';
import { searchTags } from '../../services/postService';
import type { SearchResultTags } from '../../types/SearchType';
import PostsList from '../PostsList.tsx';
import { usePostsLogic } from '../../hooks/usePostsLogic.ts';
import { useDecodeToken } from '../../hooks/useGetDecodeToken.ts';

type ViewPostsFromTagProps = {
    name: string;
};

const ViewPostsFromTag: React.FC<ViewPostsFromTagProps> = ({ name }) => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    const { connectedUser } = useDecodeToken();

    const { setSelectedImage, openDetailsModal, openResponseModal, listSubscribers, handleSubscribe, closeDetailsModal, scrollableDivRef } = usePostsLogic({ userId: 0, showAbonnes: false });

    const [responsePostsFromTag, setresponsePostsFromTag] = useState<PostType[]>([]);

    const fetchData = async () => {
        try {
            let response: SearchResultTags = { tags: [], posts: [] };
            const getResults = async () => {
                response = await searchTags(name);

                setresponsePostsFromTag(response.posts);
            };
            getResults();
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
        }
    };

    useEffect(() => {
        fetchData().catch((error) => {
            console.error(error);
        });
    }, []);

    return (
        <div className="scrollbar-child-child-container-breezy flex-2 rounded-xl shadow-xl bg-child-child-container-breezy max-h-[50vh] overflow-y-auto" id="scrollableDiv" ref={scrollableDivRef}>
            <div id="listPost">
                {responsePostsFromTag.length > 0 && (
                    <PostsList
                        posts={responsePostsFromTag.filter((post) => post.isPublished)}
                        onOpenDetails={openDetailsModal}
                        onImageClick={setSelectedImage}
                        onOpenResponse={openResponseModal}
                        listSubscribers={listSubscribers}
                        connectedUser={connectedUser}
                        handleSubscribe={handleSubscribe}
                        closeDetailsModal={closeDetailsModal}
                    />
                )}
            </div>
        </div>
    );
};

export default ViewPostsFromTag;
