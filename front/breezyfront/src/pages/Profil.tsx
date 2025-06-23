import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../hooks/useCheckIfFirstLogin';
import React, { useState, useEffect } from 'react';
import { getProfilInfos, subscribe } from '../services/profilService';
import type { profilInfos } from '../types/ProfilType';
import type { PostType } from '../types/PostType';
import UpdateProfilInfos from '../components/modals/updateProfilInfos';
import LogoComponent from '../components/logoComponent';
import ModalComponent from '../components/ModalComponent';
import TraductionComponent from '../components/traductionComponent';
import { useTranslation } from 'react-i18next';
import ThemeComponent from '../components/themeComponent';
import { motion } from 'framer-motion';
import MenuComponent from '../components/menuComponent';
import Post from '../components/postComponent';
import { useGetAllPost } from '../hooks/useGetAllPost.ts';
import DetailsPostModal from '../components/modals/detailsPostModal.tsx';
import ResponsePostModal from '../components/modals/responsePostModal.tsx';
import { createPost, findPostById } from '../services/postService.ts';
import type { FormDataPost } from '../types/FormDataPost.ts';
import SignOutComponent from '../components/signOutComponent.tsx';
import { useDecodeToken } from '../hooks/useGetDecodeToken.ts';
import type { UserType } from '../types/UserType.ts';
import type { LinkedUser } from '../types/LinkedUserType.ts';
import { useGetListSubscriber } from '../hooks/useGetListSubscriber.ts';
import { useGetDataProfile } from '../hooks/useGetDataProfile.ts';

const Profil = () => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();
    const { connectedUser } = useDecodeToken();

    const { responseProfilInfosRegister, refetchDataProfile } = useGetDataProfile();
    
    if(connectedUser && responseProfilInfosRegister){
        connectedUser.pathProfilPicture = responseProfilInfosRegister.pp;
        connectedUser.pseudo = responseProfilInfosRegister.pseudo;
        connectedUser.at = responseProfilInfosRegister.at;
    }
        
    const { listSubscribers, refetchListSubscribers } = useGetListSubscriber(connectedUser?.id_authentication);
    
    const { t } = useTranslation();
    const [showBrouillon, setShowBrouillon] = useState(false); // toggle entre brouillon/publication
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalOpen2, setIsModalOpen2] = useState(false);

    const accessToken: string | null = localStorage.getItem('accessToken');
    const { posts, refetch } = useGetAllPost();
    const [selectedPost, setSelectedPost] = useState<PostType | null>(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [isResponseModalOpen, setIsResponseModalOpen] = useState(false);
    const [formDataResponse, setFormDataResponse] = useState<FormDataPost>({
        content: '',
        image: null
    });
    const [likedPosts, setLikedPosts] = useState<{ [key: string]: boolean }>({});

    const backChange = async () => {
        if (selectedPost) {
            if (!accessToken) return;
            setSelectedPost(await findPostById(accessToken, selectedPost?.id_parent));
        } else {
            setIsDetailsModalOpen(false);
        }
    };

    const openDetailsModal = (e: React.MouseEvent<HTMLElement>, post: PostType) => {
        e.stopPropagation();
        setSelectedPost(post);
        setIsDetailsModalOpen(true);
    };

    const openResponseModal = () => {
        setIsDetailsModalOpen(false);
        setIsResponseModalOpen(true);
    };

    const handleChangeResponsePost = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormDataResponse((prev) => ({ ...prev, [name]: value }));
    };

    const handleChangeResponseImg = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            if (e.target instanceof HTMLInputElement && e.target.files && e.target.files.length > 0) {
                const file = e.target.files[0];
                const { name } = e.target;
    
                setFormDataResponse(prev => ({
                    ...prev,
                    [name]: file,
                }));
            }
        };

    const handleSubmitResponsePost = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            const accessToken: string | null = localStorage.getItem('accessToken');
            if (!accessToken) return;
            if (selectedPost) {
                await createPost(selectedPost._id, formDataResponse.content, formDataResponse.image, accessToken);
                await refetch();
                setIsResponseModalOpen(false);
                setIsDetailsModalOpen(true);
            }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.log(error);
            if (error.response) alert(error.response.data.error);
        }
        setFormDataResponse({content:'', image: null});
    };

    const handleFormSubmit = async () => {
        setIsModalOpen2(false); // Fermer le modal
        await refetchDataProfile()
    };

    const handleSubscribe = async (e: React.MouseEvent<HTMLButtonElement>, connectedUser: UserType | undefined, creator: LinkedUser | undefined) => {
        e.stopPropagation();
        console.log(connectedUser)
        console.log(creator)

        await subscribe(connectedUser, creator);
        await refetchDataProfile();
        await refetchListSubscribers();
    }

    return (
        <div className="fixed inset-0 bg-background-breezy overflow-auto">
            <div className="absolute inset-0 bg-container-breezy shadow-xl rounded-xl m-5">
                <LogoComponent />
                <ModalComponent isOpen={isModalOpen} height="50%" width="50%" onClose={() => setIsModalOpen(false)}>
                    <TraductionComponent />
                    <ThemeComponent />
                    <SignOutComponent />
                </ModalComponent>
                {isModalOpen2 && responseProfilInfosRegister && (
                    <ModalComponent isOpen={isModalOpen2} height="75%" width="50%" onClose={() => setIsModalOpen2(false)}>
                        <div className="flex justify-center">
                            <span className="text-2xl text-breezy font-bold">{t('pages.profilRegister.title')}</span>
                        </div>
                        <UpdateProfilInfos actualProfilInfos={responseProfilInfosRegister} onClose={handleFormSubmit} />
                    </ModalComponent>
                )}
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.3 }} className="absolute inset-0 p-5">
                    <div className="flex h-full">
                        <MenuComponent onParametersClick={() => setIsModalOpen(true)} />
                        <div className="flex-1 flex flex-col gap-4 px-4 min-h-0 min-w-0">
                            <div className="flex gap-4 flex-1  max-h-[35%]">
                                <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy overflow-y-auto scrollbar-child-container-breezy p-4 flex flex-col gap-4 text-breezy">
                                    <div className="flex justify-between items-center">
                                        <div className="flex">
                                            <img src={responseProfilInfosRegister && responseProfilInfosRegister.pp ? import.meta.env.VITE_LINK_USER_SERVICE + responseProfilInfosRegister.pp : ''} alt="Profile" className="bg-green-breezy w-25 h-25 rounded-full object-cover" />
                                            <div className="flex flex-col ms-5 mt-5">
                                                <span className="text-3xl ">{responseProfilInfosRegister?.pseudo}</span>
                                                <span>@{responseProfilInfosRegister?.at}</span>
                                            </div>
                                        </div>
                                        <button
                                            className="bg-green-breezy p-2 px-5 cursor-pointer rounded-xl self-start text-white font-bold hover:text-green-breezy hover:bg-white border-green-breezy border-2 transition duration-300"
                                            onClick={() => setIsModalOpen2(true)}
                                        >
                                            {t('pages.profil.middleBar.firstTopBox.modifyProfil')}
                                        </button>
                                    </div>
                                    <div className="flex justify-start text-breezy space-x-10 text-md px-3">
                                        <div>
                                            {t('pages.profil.middleBar.firstTopBox.followers')}<span className="font-bold">{responseProfilInfosRegister?.nbFollower}</span>
                                        </div>
                                        <div>
                                            {t('pages.profil.middleBar.firstTopBox.subscribers')}<span className="font-bold">{responseProfilInfosRegister?.nbSubcriber}</span>
                                        </div>
                                    </div>
                                    <div className="whitespace-pre-wrap break-words px-3 w-full max-w-full min-w-0">{responseProfilInfosRegister?.bio?.replace(/(\r\n|\n|\r)/gm, '')}</div>
                                </div>
                                <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy flex self-end justify-between overflow-hidden">
                                    <button
                                        className={`border-green-breezy border-2 rounded-md m-3 p-1 w-full cursor-pointer transition-[background-color,color,font-weight] duration-300
                                        ${!showBrouillon ? 'bg-green-breezy text-white font-bold' : 'text-breezy hover:bg-green-breezy hover:text-white hover:font-bold'}`}
                                        onClick={() => setShowBrouillon(false)}
                                    >
                                        {t('pages.profil.middleBar.secondTopBox.postedStateButton')}
                                    </button>
                                    <button
                                        className={`border-green-breezy border-2 rounded-md m-3 p-1 w-full cursor-pointer transition-[background-color,color,font-weight] duration-300
                                        ${showBrouillon ? 'bg-green-breezy text-white font-bold' : 'text-breezy hover:bg-green-breezy hover:text-white hover:font-bold'}`}
                                        onClick={() => setShowBrouillon(true)}
                                    >
                                        {t('pages.profil.middleBar.secondTopBox.draftStateButton')}
                                    </button>
                                </div>
                            </div>
                            <div className="scrollbar-child-container-breezy flex-2 rounded-xl shadow-xl bg-child-container-breezy overflow-y-auto">
                                <div id="listPost">
                                    {posts
                                        .filter((post) => post.isPublished !== showBrouillon) // filtre en fonction de l'état
                                        .map((post) => (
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
                                                onClick={(e: React.MouseEvent<HTMLElement>) => {
                                                    openDetailsModal(e, post);
                                                }}
                                                handleSubscribe={handleSubscribe}
                                            />
                                        ))}
                                </div>
                            </div>
                        </div>
                        <div className="relative w-[15%] h-[88%] self-end rounded-xl shadow-xl bg-child-container-breezy overflow-hidden" />
                    </div>
                    <ModalComponent isOpen={isModalOpen} height="50%" width="50%" onClose={() => setIsModalOpen(false)}>
                        <TraductionComponent />
                        <ThemeComponent />
                    </ModalComponent>
                    {isModalOpen2 && responseProfilInfosRegister && (
                        <ModalComponent isOpen={isModalOpen2} height="75%" width="50%" onClose={() => setIsModalOpen2(false)}>
                            <div className="flex justify-center">
                                <span className="text-2xl font-bold">Changer les infos du profil</span>
                            </div>
                            <UpdateProfilInfos actualProfilInfos={responseProfilInfosRegister} onClose={handleFormSubmit} />
                        </ModalComponent>
                    )}

                    {selectedPost && (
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
                    )}

                    {selectedPost && (
                        <ResponsePostModal
                            isOpen={isResponseModalOpen}
                            onClose={() => setIsResponseModalOpen(false)}
                            postType={selectedPost}
                            formData={formDataResponse}
                            isSub={listSubscribers?.some((s) => s.id_authentication === selectedPost.creator.id_authentication) || false}
                            handleChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => handleChangeResponsePost(e)}
                            handleSubmit={(e: React.FormEvent) => handleSubmitResponsePost(e)}
                            handleChangeImg={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => handleChangeResponseImg(e)}
                            handleSubscribe={handleSubscribe}
                        />
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Profil;
