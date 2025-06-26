import { useCheckValidateJWT } from '../../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../../hooks/useCheckIfFirstLogin';
import { useState } from 'react';
import React from 'react';
import { searchTags } from '../../services/postService';
import type { SearchResultFill } from '../../types/SearchType';
import PostsList from '../PostsList.tsx';
import { usePostsLogic } from '../../hooks/usePostsLogic.ts';
import { useDecodeToken } from '../../hooks/useGetDecodeToken.ts';
import ModalComponent from '../ModalComponent.tsx';
import DetailsPostModal from './detailsPostModal.tsx';
import ResponsePostModal from './responsePostModal.tsx';
import { searchUsers } from '../../services/userService.ts';

type ViewPostsFromTagProps = {
    name: string;
};

const ViewPostsFromTag: React.FC<ViewPostsFromTagProps> = ({ name }) => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    const { connectedUser } = useDecodeToken();

    const {
        setSelectedImage,
        openDetailsModal,
        openResponseModal,
        listSubscribers,
        handleSubscribe,
        closeDetailsModal,
        scrollableDivRef,
        selectedPost,
        isDetailsModalOpen,
        setIsDetailsModalOpen,
        setSelectedPost,
        backChange,
        isResponseModalOpen,
        setIsResponseModalOpen,
        formDataResponse,
        handleSubmitResponsePost,
        setFormDataResponse,
        posts,
    } = usePostsLogic({ userId: 0, showAbonnes: false, tags: true, tagName: name });

    const [isTagOrUserTrigger, setIsTagOrUserTrigger] = useState(false);
    const [searchResults, setSearchResults] = useState<SearchResultFill[]>([]);

    const fillPreviewResponse = (nameEntry: string, start: number, end: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = e.target.value;
        const newValue = value.slice(0, start) + nameEntry + value.slice(end);
        setFormDataResponse((prev) => ({
            ...prev,
            [e.target.name]: newValue,
        }));
        setIsTagOrUserTrigger(false);
    };

    const contentFormat = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, value: string) => {
        if (value == '') {
            setIsTagOrUserTrigger(false);
        } else {
            //Take the cursor position
            const cursorPosition = e.target.selectionStart;
            if (cursorPosition) {
                let i = cursorPosition;
                //Get the first letter of the word beeing written
                while (i > 0) {
                    if (value[i - 1] == ' ') break;
                    i--;
                }
                //If the first letter refer to a tag or a mention
                if (value[i] == '@' || value[i] == '#') {
                    let j = cursorPosition;
                    //Check when the word end
                    while (j < value.length) {
                        if (value[j - 1] == ' ') break;
                        j++;
                    }
                    const word = value.slice(i + 1, j);

                    if (value[i] == '@') {
                        const getResults = async () => {
                            const result = await searchUsers(word);
                            if (result.length != 0) setIsTagOrUserTrigger(true);
                            const resultsArray = result.map((result) => ({
                                name: result.name,
                                start: i,
                                end: j,
                                inputRef: e,
                            }));
                            setSearchResults(resultsArray);
                        };
                        getResults().catch(console.error);
                    }
                    if (value[i] == '#') {
                        const getResults = async () => {
                            const results = await searchTags(word);
                            const result = results.tags;
                            if (result.length != 0) setIsTagOrUserTrigger(true);
                            const resultsArray = result.map((result) => ({
                                name: result.name,
                                start: i,
                                end: j,
                                inputRef: e,
                            }));
                            setSearchResults(resultsArray);
                        };
                        getResults().catch(console.error);
                    } else {
                        setIsTagOrUserTrigger(false);
                    }
                } else {
                    setIsTagOrUserTrigger(false);
                }
            }
        }
    };

    const handleChangeResponsePost = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        contentFormat(e, value);
        setFormDataResponse((prev) => ({ ...prev, [name]: value }));
    };

    const handleChangeResponseImg = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (e.target instanceof HTMLInputElement && e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const { name } = e.target;
            setFormDataResponse((prev) => ({ ...prev, [name]: file }));
        }
    };

    return (
        <>
            <div className="scrollbar-child-child-container-breezy flex-2 rounded-xl shadow-xl bg-child-child-container-breezy max-h-[80vh] overflow-y-auto" id="scrollableDiv" ref={scrollableDivRef}>
                <div id="listPost">
                    <PostsList
                        posts={posts}
                        onOpenDetails={openDetailsModal}
                        onImageClick={setSelectedImage}
                        onOpenResponse={openResponseModal}
                        listSubscribers={listSubscribers}
                        connectedUser={connectedUser}
                        handleSubscribe={handleSubscribe}
                    ></PostsList>
                </div>
            </div>
            {selectedPost && (
                <ModalComponent
                    isOpen={isDetailsModalOpen}
                    height="75%"
                    width="75%"
                    onClose={() => {
                        closeDetailsModal();
                        setIsDetailsModalOpen(false);
                    }}
                >
                    <DetailsPostModal
                        isOpen={isDetailsModalOpen}
                        onClose={() => setIsDetailsModalOpen(false)}
                        postType={selectedPost}
                        onOpenDetailsModal={openDetailsModal}
                        onOpenResponseModal={openResponseModal}
                        setSelectedPost={setSelectedPost}
                        backChange={backChange}
                        listSubscribers={listSubscribers}
                        isSub={listSubscribers?.some((s) => s.id_authentication === selectedPost.creator.id_authentication) || false}
                        handleSubscribe={handleSubscribe}
                    />
                </ModalComponent>
            )}

            {selectedPost && (
                <ModalComponent
                    isOpen={isResponseModalOpen}
                    height="75%"
                    width="50%"
                    onClose={() => {
                        closeDetailsModal();
                        setIsResponseModalOpen(false);
                    }}
                >
                    <ResponsePostModal
                        isOpen={isResponseModalOpen}
                        onClose={() => setIsResponseModalOpen(false)}
                        postType={selectedPost}
                        formData={formDataResponse}
                        isSub={listSubscribers?.some((s) => s.id_authentication === selectedPost.creator.id_authentication) || false}
                        handleChange={handleChangeResponsePost}
                        handleSubmit={handleSubmitResponsePost}
                        handleChangeImg={handleChangeResponseImg}
                        isTagOrUserTrigger={isTagOrUserTrigger}
                        searchResults={searchResults}
                        fillPreviewResponse={fillPreviewResponse}
                        handleSubscribe={handleSubscribe}
                    />
                </ModalComponent>
            )}
        </>
    );
};

export default ViewPostsFromTag;
