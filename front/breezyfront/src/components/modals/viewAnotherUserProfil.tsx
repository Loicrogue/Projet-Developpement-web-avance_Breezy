import { useCheckValidateJWT } from '../../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../../hooks/useCheckIfFirstLogin';
import { useState, useEffect } from 'react';
import { getProfilInfos } from '../../services/profilService';
import { getPostByUserId } from '../../services/postService';
import type { profilInfos } from '../../types/ProfilType';
import type { PostType } from '../../types/PostType';
import React from 'react';
import PostsList from '../PostsList.tsx';
import { useTranslation } from 'react-i18next';
import { usePostsLogic } from '../../hooks/usePostsLogic.ts';
import ModalComponent from '../ModalComponent.tsx';
import DetailsPostModal from './detailsPostModal.tsx';
import ResponsePostModal from './responsePostModal.tsx';

type CreatePostModalProps = {
    idUser: number;
};

const ViewAnotherUserProfil: React.FC<CreatePostModalProps> = ({ idUser }) => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    const { t } = useTranslation();

    const [responseOtherProfilInfosRegister, setresponseOtherProfilInfosRegister] = useState<profilInfos>();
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
    } = usePostsLogic({ userId: idUser });

    const fetchData = async () => {
        try {
            const response = await getProfilInfos(idUser);
            setresponseOtherProfilInfosRegister(response);

            const responsePost = await getPostByUserId(idUser);
            console.log('newpost', responsePost);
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

    return (
        // <>
        //     <div> user : {responseOtherProfilInfosRegister?.at}</div>
        //     <div> user : {responseOtherProfilInfosRegister?.pseudo}</div>
        //     <div>
        //         post :{' '}
        //         {responsePostRegister.map((post) => (
        //             <div key={post._id}>{post.content}</div>
        //         ))}
        //     </div>
        // </>
        <div className="flex-1 flex flex-col gap-4 px-4 min-h-0 min-w-0">
            <div className="flex gap-4 flex-1  max-h-[35%]">
                <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy overflow-y-auto scrollbar-child-container-breezy p-4 flex flex-col gap-4 text-breezy">
                    <div className="flex justify-between items-center">
                        <div className="flex">
                            <img
                                src={responseOtherProfilInfosRegister && responseOtherProfilInfosRegister.pp ? import.meta.env.VITE_LINK_USER_SERVICE + responseOtherProfilInfosRegister.pp : ''}
                                alt="Profile"
                                className="bg-green-breezy w-25 h-25 rounded-full object-cover"
                            />
                            <div className="flex flex-col ms-5 mt-5">
                                <span className="text-3xl ">{responseOtherProfilInfosRegister?.pseudo}</span>
                                <span>@{responseOtherProfilInfosRegister?.at}</span>
                            </div>
                        </div>
                        <button className="bg-green-breezy p-2 px-5 cursor-pointer rounded-xl self-start text-white font-bold hover:text-green-breezy hover:bg-white border-green-breezy border-2 transition duration-300">
                            S'abonner
                        </button>
                    </div>
                    <div className="flex justify-start text-breezy space-x-10 text-md px-3">
                        <div>
                            {t('pages.profil.middleBar.firstTopBox.following')}
                            <span className="font-bold">{responseOtherProfilInfosRegister?.nbFollower}</span>
                        </div>
                        <div>
                            {t('pages.profil.middleBar.firstTopBox.followers')}
                            <span className="font-bold">{responseOtherProfilInfosRegister?.nbSubcriber}</span>
                        </div>
                    </div>
                    <div className="whitespace-pre-wrap break-words px-3 w-full max-w-full min-w-0">{responseOtherProfilInfosRegister?.bio?.replace(/(\r\n|\n|\r)/gm, '')}</div>
                </div>
            </div>
            <div className="scrollbar-child-container-breezy flex-2 rounded-xl shadow-xl bg-child-container-breezy overflow-y-auto" id="scrollableDiv" ref={scrollableDivRef}>
                <div id="listPost">
                    <PostsList posts={responsePostRegister} onOpenDetails={openDetailsModal} onImageClick={setSelectedImage} onOpenResponse={openResponseModal} />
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
                        handleChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => handleChangeResponsePost(e)}
                        handleSubmit={(e: React.FormEvent) => handleSubmitResponsePost(e)}
                        handleChangeImg={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => handleChangeResponseImg(e)}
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
