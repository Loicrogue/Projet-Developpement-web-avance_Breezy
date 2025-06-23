import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MagnifyingGlassIcon, ArrowPathIcon } from '@heroicons/react/24/solid';

// Types
import type { PostType } from '../types/PostType';
import type { FormDataPost } from '../types/FormDataPost';

// Hooks custom
import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../hooks/useCheckIfFirstLogin';

// Services
import { createPost } from '../services/postService';

// Components
import LogoComponent from '../components/logoComponent';
import ModalComponent from '../components/ModalComponent';
import TraductionComponent from '../components/traductionComponent';
import ThemeComponent from '../components/themeComponent';
import MenuComponent from '../components/menuComponent';
import CreatePostModal from '../components/modals/createPostModal';
import DetailsPostModal from '../components/modals/detailsPostModal';
import ResponsePostModal from '../components/modals/responsePostModal';
import ViewAnotherUserProfil from '../components/modals/viewAnotherUserProfil';
import { SearchBar } from '../components/searchBar';
import PostsList from '../components/PostsList.tsx';
import { usePostsLogic } from '../hooks/usePostsLogic.ts';

const Home = () => {
    // Validation et premiers accès
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    // Traduction
    const { t } = useTranslation();

    const {
        isModalOpen,
        setIsModalOpen,
        isModalOpen2,
        setIsModalOpen2,
        selectedImage,
        setSelectedImage,
        closeImageModal,
        accessToken,
        selectedPost,
        setSelectedPost,
        isDetailsModalOpen,
        setIsDetailsModalOpen,
        isResponseModalOpen,
        setIsResponseModalOpen,
        backChange,
        openDetailsModal,
        openResponseModal,
        posts,
        setPosts,
        loading,
        formDataResponse,
        setFormDataResponse,
        scrollableDivRef,
        handleSubmitResponsePost,
        fetchData,
        responseProfilInfosRegister,
    } = usePostsLogic({ userId: 0 });

    // States principaux
    const [showAbonnes, setAbonnes] = useState(false);

    const [isModalOpen3, setIsModalOpen3] = useState(false);

    const [formData, setFormData] = useState<FormDataPost>({
        content: '',
        image: null,
    });

    // Handlers formulaire création post
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleChangeImg = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (e.target instanceof HTMLInputElement && e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const { name } = e.target;
            setFormData((prev) => ({ ...prev, [name]: file }));
        }
    };

    // Recherche
    const [selectedResultSearchBar, setSelectedResultSearchBar] = useState<number>();

    // Effet pour récupérer les infos profil au chargement
    useEffect(() => {
        fetchData().catch((error) => {
            console.error(error);
        });
    }, []);

    // Fonction de récupération des infos profil

    const handleSubmit = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            if (!accessToken) return;

            const response = await createPost(null, formData.content, formData.image, accessToken);
            const newPost = (response as { post: PostType }).post;

            setPosts((prevPosts) => [newPost, ...prevPosts]);

            setIsModalOpen2(false);
        } catch (error: any) {
            console.log(error);
            if (error.response) alert(error.response.data.error);
            else alert(error.message || 'Une erreur inconnue est survenue');
        }
        setFormData({ content: '', image: null });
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

    // Handler pour la sélection dans la barre de recherche
    const handleSearchSelect = (id: number, type: string) => {
        if (type === 'user') {
            setSelectedResultSearchBar(id);
            setIsModalOpen3(true);
        }
    };

    return (
        <div className="fixed inset-0 bg-background-breezy overflow-auto">
            <div className="absolute inset-0 bg-container-breezy shadow-xl rounded-xl m-5">
                <LogoComponent />
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.3 }} className="absolute inset-0 p-5">
                    <div className="flex h-full">
                        <MenuComponent onParametersClick={() => setIsModalOpen(true)} />
                        <div className="flex-1 flex flex-col gap-4 px-4 min-h-0">
                            <div className="flex gap-4 flex-1">
                                <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy flex self-end justify-between">
                                    <button
                                        className={`border-green-breezy border-2 rounded-md m-3 p-1 w-full cursor-pointer transition-[background-color,color,font-weight] duration-300
                                        ${!showAbonnes ? 'bg-green-breezy text-white font-bold' : 'text-black hover:bg-green-breezy hover:text-white hover:font-bold'}`}
                                        onClick={() => setAbonnes(false)}
                                    >
                                        Flux
                                    </button>
                                    <button
                                        className={`border-green-breezy border-2 rounded-md m-3 p-1 w-full cursor-pointer transition-[background-color,color,font-weight] duration-300
                                        ${showAbonnes ? 'bg-green-breezy text-white font-bold' : 'text-black hover:bg-green-breezy hover:text-white hover:font-bold'}`}
                                        onClick={() => setAbonnes(true)}
                                    >
                                        Abonnés
                                    </button>
                                </div>
                                <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy flex items-center self-end px-3 py-2">
                                    <MagnifyingGlassIcon className="w-5 h-5 text-green-breezy m-3 cursor-pointer" />
                                    <SearchBar searchUsers={true} searchTags={true} onSelect={handleSearchSelect} />
                                    <button type="button" className="p-2 rounded-4xl hover:bg-green-breezy/10 cursor-pointer transition duration-300">
                                        <ArrowPathIcon className="size-6 text-green-breezy" />
                                    </button>
                                </div>
                            </div>
                            <div className="scrollbar-child-container-breezy flex-9 rounded-xl shadow-xl bg-child-container-breezy overflow-y-auto" id="scrollableDiv" ref={scrollableDivRef}>
                                <div id="listPost">
                                    <PostsList posts={posts} filterCondition={showAbonnes} onOpenDetails={openDetailsModal} onImageClick={setSelectedImage} onOpenResponse={openResponseModal} />
                                    {loading && <div className="text-center p-4">Chargement...</div>}
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4 h-full w-[20%]">
                            <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy overflow-hidden p-4 flex flex-col gap-4">
                                <div className="flex flex-col gap-4 flex-grow">
                                    <div className="flex flex-col items-start mt-2 px-3">
                                        <img
                                            src={responseProfilInfosRegister?.pp ? import.meta.env.VITE_LINK_USER_SERVICE + responseProfilInfosRegister.pp : ''}
                                            alt="Profile"
                                            className="bg-green-breezy w-24 h-24 rounded-full object-cover"
                                        />
                                        <span className="text-xl font-semibold mt-3 max-w-full" title={responseProfilInfosRegister?.pseudo}>
                                            {responseProfilInfosRegister?.pseudo}
                                        </span>
                                        <span className="text-sm text-gray-500 max-w-full" title={responseProfilInfosRegister?.at}>
                                            @{responseProfilInfosRegister?.at}
                                        </span>
                                    </div>

                                    <div className="flex justify-start space-x-10 text-md px-3">
                                        <div>
                                            {t('pages.home.rightSideBar.profilBox.following')} <span className="font-bold">{responseProfilInfosRegister?.nbFollower}</span>
                                        </div>
                                        <div>
                                            {t('pages.home.rightSideBar.profilBox.followers')} <span className="font-bold">{responseProfilInfosRegister?.nbSubcriber}</span>
                                        </div>
                                    </div>
                                    <div className="whitespace-pre-wrap break-words px-3 w-full">
                                        {responseProfilInfosRegister?.bio && responseProfilInfosRegister.bio.length > 75
                                            ? responseProfilInfosRegister.bio.slice(0, 75) + '...'
                                            : responseProfilInfosRegister?.bio}
                                    </div>
                                </div>
                                <button
                                    className="bg-green-breezy p-2 px-5 cursor-pointer rounded-xl self-end text-white font-bold hover:text-green-breezy hover:bg-white border-green-breezy border-2 transition duration-300 mt-auto"
                                    onClick={() => setIsModalOpen2(true)}
                                >
                                    {t('pages.home.rightSideBar.profilBox.addAPost')}
                                </button>
                            </div>
                            <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy overflow-hidden">{/* Contenu de la 2ème div */}</div>
                        </div>
                    </div>
                    <ModalComponent isOpen={isModalOpen} height="50%" width="50%" onClose={() => setIsModalOpen(false)}>
                        <TraductionComponent />
                        <ThemeComponent />
                    </ModalComponent>

                    {isModalOpen2 && responseProfilInfosRegister && (
                        <ModalComponent isOpen={isModalOpen2} height="auto" width="50%" onClose={() => setIsModalOpen2(false)}>
                            <div className="flex justify-center">
                                <span className="text-2xl font-bold"> {t('pages.home.rightSideBar.profilBox.addAPost')}</span>
                            </div>
                            <CreatePostModal
                                handleChange={handleChange}
                                handleChangeImg={handleChangeImg}
                                formData={formData}
                                onPostCreated={(e: React.FormEvent) => {
                                    handleSubmit(e).then();
                                }}
                            />
                        </ModalComponent>
                    )}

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

                    {isModalOpen3 && selectedResultSearchBar && (
                        <ModalComponent isOpen={isModalOpen3} height="90%" width="90%" onClose={() => setIsModalOpen3(false)}>
                            <div className="flex justify-center">
                                <span className="text-2xl font-bold"></span>
                            </div>
                            <ViewAnotherUserProfil idUser={selectedResultSearchBar} />
                        </ModalComponent>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Home;
