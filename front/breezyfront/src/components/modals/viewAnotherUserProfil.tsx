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
import { getPostByUserId } from '../../services/postService.ts';
import ModalComponent from '../ModalComponent.tsx';
import ResponsePostModal from './responsePostModal.tsx';
import DetailsPostModal from './detailsPostModal.tsx';
import PostsList from '../PostsList.tsx';
import type { UserType } from '../../types/UserType.ts';
import type { LinkedUser } from '../../types/LinkedUserType.ts';
import { usePostsLogic } from '../../hooks/usePostsLogic.ts';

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
        closeDetailsModal,
        responseProfilInfosRegister,
    } = usePostsLogic({ userId: idUser, showAbonnes: false });

    if (connectedUser && responseProfilInfosRegister) {
        connectedUser.pathProfilPicture = responseProfilInfosRegister.pp;
        connectedUser.pseudo = responseProfilInfosRegister.pseudo;
        connectedUser.at = responseProfilInfosRegister.at;
    }

    const [isTagOrUserTrigger, setIsTagOrUserTrigger] = useState(false);
    const [searchResults, setSearchResults] = useState<SearchResultFill[]>([]);

    const refetchDataProfile = async () => {
        await fetchData();
    };
    const [isSubscribed, setIsSubscribed] = useState(false);

    useEffect(() => {
        if (listSubscribers && connectedUser) {
            const isSub = listSubscribers.some((sub) => sub.id_authentication === idUser);
            setIsSubscribed(isSub);
        }
    }, [listSubscribers, idUser]);

    const fetchData = async () => {
        try {
            const response = await getProfilInfos(idUser);
            setresponsePostsFromTag(response);

            const responsePost = await getPostByUserId(idUser);
            setResponsePostRegister(responsePost);
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
        }
    };

    // Handlers formulaire réponse post
    const handleChangeResponsePost = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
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

    useEffect(() => {
        if (listSubscribers && connectedUser) {
            const isSub = listSubscribers.some((sub) => sub.id_authentication === idUser);
            setIsSubscribed(isSub);
        }
    }, [listSubscribers, idUser]);

    const handleSubscribe = async (e: React.MouseEvent<HTMLButtonElement>, connectedUser: UserType | undefined, creator: LinkedUser | undefined) => {
        e.stopPropagation();

        try {
            await subscribe(connectedUser, creator);
            await refetchDataProfile();
            await refetchListSubscribers();
        } catch (err) {
            console.error('Erreur dans le subscribe :', err);
        }
    };

    const fillPreviewResponse = (nameEntry: string, start: number, end: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = e.target.value;
        const newValue = value.slice(0, start) + nameEntry + value.slice(end);
        setFormDataResponse((prev) => ({
            ...prev,
            [e.target.name]: newValue,
        }));
        setIsTagOrUserTrigger(false);
    };

    return (
        <div className="flex-1 flex flex-col gap-4 px-4 min-h-0 min-w-0">
            <div className="flex gap-4 flex-1  max-h-[35%]">
                <div className="flex-1 rounded-xl shadow-xl bg-child-child-container-breezy overflow-y-auto scrollbar-child-container-breezy p-4 flex flex-col gap-4 text-breezy">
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
                        {connectedUser && connectedUser.id_authentication != idUser && (
                            <button
                                className="p-2 px-5 cursor-pointer rounded-xl self-start font-bold border-2 transition duration-300 bg-green-breezy text-white border-green-breezy hover:bg-white hover:text-green-breezy"
                                onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
                                    responsePostsFromTag &&
                                    handleSubscribe(e, connectedUser, {
                                        id_authentication: idUser,
                                        _id: String(idUser),
                                        at: responsePostsFromTag.at,
                                        pathProfilPicture: responsePostsFromTag.pp,
                                        pseudo: responsePostsFromTag.pseudo,
                                    })
                                }
                            >
                                {isSubscribed ? t('pages.home.viewProfilModal.unsubscribeButton') : t('pages.home.viewProfilModal.subscribeButton')}
                            </button>
                        )}
                    </div>
                    <div className="flex justify-start text-breezy space-x-10 text-md px-3">
                        <div>
                            {t('pages.profil.middleBar.firstTopBox.followers')}
                            <span className="font-bold">{responsePostsFromTag?.nbFollower}</span>
                        </div>
                        <div>
                            {t('pages.profil.middleBar.firstTopBox.subscribers')}
                            <span className="font-bold">{responsePostsFromTag?.nbSubcriber}</span>
                        </div>
                    </div>
                    <div className="whitespace-pre-wrap break-words px-3 w-full max-w-full min-w-0">{responsePostsFromTag?.bio?.replace(/(\r\n|\n|\r)/gm, '')}</div>
                </div>
            </div>
            <div className="scrollbar-child-child-container-breezy flex-2 rounded-xl shadow-xl bg-child-child-container-breezy max-h-[50vh] overflow-y-auto" id="scrollableDiv" ref={scrollableDivRef}>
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
                    width="75%"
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
