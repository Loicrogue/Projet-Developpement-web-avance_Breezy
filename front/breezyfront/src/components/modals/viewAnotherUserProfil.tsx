import { useCheckValidateJWT } from '../../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../../hooks/useCheckIfFirstLogin';
import { useState, useEffect } from 'react';
import { getProfilInfos, subscribe } from '../../services/profilService';
import type { profilInfos } from '../../types/ProfilType';
import React from 'react';
import { useDecodeToken } from '../../hooks/useGetDecodeToken.ts';
import { useTranslation } from 'react-i18next';
import { useGetListSubscriber } from '../../hooks/useGetListSubscriber.ts';
import type { PostType } from '../../types/PostType.ts';
import type { SearchResultFill } from '../../types/SearchType.ts';
import { getPostByUserId, searchTags } from '../../services/postService.ts';
import { searchUsers } from '../../services/userService.ts';
import ModalComponent from '../ModalComponent.tsx';
import ResponsePostModal from './responsePostModal.tsx';
import DetailsPostModal from './detailsPostModal.tsx';
import PostsList from '../PostsList.tsx';
import type { UserType } from '../../types/UserType.ts';
import type { LinkedUser } from '../../types/LinkedUserType.ts';
import {usePostsLogic} from "../../hooks/usePostsLogic.ts"

type ViewAnotherUserProfilProps = {
    idUser: number;
};

const ViewAnotherUserProfil: React.FC<ViewAnotherUserProfilProps> = ({ idUser }) => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();
    const { connectedUser } = useDecodeToken();
    const { t } = useTranslation();
    const { listSubscribers, refetchListSubscribers } = useGetListSubscriber(connectedUser?.id_authentication);

    const [responsePostsFromTag, setresponsePostsFromTag] = useState<profilInfos>();
    const [responsePostRegister, setResponsePostRegister] = useState<PostType[]>([]);
    const {
        selectedPost,
        isDetailsModalOpen,
        openResponseModal,
        setIsDetailsModalOpen,
        selectedImage,
        setSelectedImage,
        openDetailsModal,
        scrollableDivRef,
        closeImageModal,
        setSelectedPost,
        backChange,
        isResponseModalOpen,
        setIsResponseModalOpen,
        formDataResponse,
        setFormDataResponse,
        handleSubmitResponsePost,
        posts,
    } = usePostsLogic({ userId: idUser });

    const [isTagOrUserTrigger, setIsTagOrUserTrigger] = useState(false);
    const [searchResults, setSearchResults] = useState<SearchResultFill[]>([]);
    
    const fetchData = async () => {
        try {
            const response = await getProfilInfos(idUser);
            setresponsePostsFromTag(response);

            const responsePost = await getPostByUserId(idUser);
            console.log('newpost', responsePost);
            setResponsePostRegister(responsePost);
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
        }
    };

    const contentFormat = (e : React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, value : string) => {
        
        if(value == ""){
            setIsTagOrUserTrigger(false);
        } else {
            //Take the cursor position
            const cursorPosition = e.target.selectionStart;
            if( cursorPosition){
                let i = cursorPosition;
                //Get the first letter of the word beeing written
                while(i > 0){
                    if (value[i-1] == " ") break;
                    i--;
                }
                //If the first letter refer to a tag or a mention 
                if( value[i] == "@" || value[i] == "#"){

                    let j = cursorPosition;
                    //Check when the word end
                    while(j < value.length){
                        if (value[j-1] == " ") break;
                        j++;
                    }
                    const word = value.slice(i+1, j);

                    if ( value[i] == "@"){
                        const getResults = async () => {
                            const result = await searchUsers(word);
                            if(result.length != 0) setIsTagOrUserTrigger(true);
                            const resultsArray = result.map((result) => ({
                                name: result.name,
                                start: i,
                                end: j,
                                inputRef: e
                            }));
                            setSearchResults(resultsArray);
                        }
                        getResults();
                    }
                    if ( value[i] == "#"){
                        const getResults = async () => {
                            const results = await searchTags(word);
                            const result = results.tags;
                            if(result.length != 0) setIsTagOrUserTrigger(true);
                            const resultsArray = result.map((result) => ({
                                name: result.name,
                                start: i,
                                end: j,
                                inputRef: e
                            }));
                            setSearchResults(resultsArray);
                        }
                        getResults();
                    }
                    else{
                        setIsTagOrUserTrigger(false);
                    }
                } else { setIsTagOrUserTrigger(false); }
            }
        }
    }
    
    // Handlers formulaire réponse post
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

    useEffect(() => {
        fetchData().catch((error) => {
            console.error(error);
        });
    }, []);

    const handleSubscribe = async (e: React.MouseEvent<HTMLButtonElement>, connectedUser: UserType | undefined, creator: LinkedUser) => {
        e.stopPropagation();
        await subscribe(connectedUser, creator);
        await refetchDataProfile();
        await refetchListSubscribers();
    }

    const fillPreviewResponse = (nameEntry : string, start :number, end :number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = e.target.value;
        const newValue = value.slice(0, start) + nameEntry + value.slice(end);
        setFormDataResponse((prev) => ({
            ...prev,
            [e.target.name]: newValue
        }));
        setIsTagOrUserTrigger(false);
    }

    return (
        <div className="flex-1 flex flex-col gap-4 px-4 min-h-0 min-w-0">
            <div className="flex gap-4 flex-1  max-h-[35%]">
                <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy overflow-y-auto scrollbar-child-container-breezy p-4 flex flex-col gap-4 text-breezy">
                    <div className="flex justify-between items-center">
                        <div className="flex">
                            <img
                                src={responsePostsFromTag && responsePostsFromTag.pp ? import.meta.env.VITE_LINK_USER_SERVICE + responsePostsFromTag.pp : ''}
                                alt="Profile"
                                className="bg-green-breezy w-25 h-25 rounded-full object-cover"
                            />
                            <div className="flex flex-col ms-5 mt-5">
                                <span className="text-3xl ">{responsePostsFromTag?.pseudo}</span>
                                <span>@{responsePostsFromTag?.at}</span>
                            </div>
                        </div>
                        <button className="bg-green-breezy p-2 px-5 cursor-pointer rounded-xl self-start text-white font-bold hover:text-green-breezy hover:bg-white border-green-breezy border-2 transition duration-300">
                            Sabonner
                        </button>
                    </div>
                    <div className="flex justify-start text-breezy space-x-10 text-md px-3">
                        <div>
                            {t('pages.profil.middleBar.firstTopBox.following')}
                            <span className="font-bold">{responsePostsFromTag?.nbFollower}</span>
                        </div>
                        <div>
                            {t('pages.profil.middleBar.firstTopBox.followers')}
                            <span className="font-bold">{responsePostsFromTag?.nbSubcriber}</span>
                        </div>
                    </div>
                    <div className="whitespace-pre-wrap break-words px-3 w-full max-w-full min-w-0">{responsePostsFromTag?.bio?.replace(/(\r\n|\n|\r)/gm, '')}</div>
                </div>
            </div>
            <div className="scrollbar-child-container-breezy flex-2 rounded-xl shadow-xl bg-child-container-breezy max-h-[50vh] overflow-y-auto" id="scrollableDiv" ref={scrollableDivRef}>
                <div id="listPost">
                    <PostsList posts={posts} onOpenDetails={openDetailsModal} onImageClick={setSelectedImage} onOpenResponse={openResponseModal} />
                </div>
            </div>
            {selectedPost && (
                <ModalComponent isOpen={isDetailsModalOpen} height="75%" width="75%" onClose={() => setIsDetailsModalOpen(false)}>
                    <DetailsPostModal
                        isOpen={isDetailsModalOpen}
                        onClose={() => setIsDetailsModalOpen(false)}
                        postType={selectedPost}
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
                <ModalComponent isOpen={isResponseModalOpen} height="75%" width="75%" onClose={() => setIsResponseModalOpen(false)}>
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

            {selectedImage && (
                <ModalComponent isOpen={!!selectedImage} height="auto" width="50%" onClose={closeImageModal}>
                    <div className="flex justify-center items-center w-full h-full">
                        <img src={selectedImage} alt="media-fullscreen" className="max-w-full max-h-[90vh] rounded-xl" />
                    </div>
                </ModalComponent>
            )}
        </div>
    );
};

export default ViewAnotherUserProfil;
function refetchDataProfile() {
    throw new Error('Function not implemented.');
}

