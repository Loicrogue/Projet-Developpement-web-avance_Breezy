import React, { useState, useEffect } from 'react';
import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT.ts';
import { useCheckIfFirstLogin } from '../hooks/useCheckIfFirstLogin.ts';
import { getProfilInfos } from '../services/profilService.ts';
import type { profilInfos } from '../types/ProfilType.ts';
import LogoComponent from '../components/logoComponent.tsx';
import ParametersComponent from '../components/parametersComponent.tsx';
import ModalComponent from '../components/ModalComponent.tsx';
import TraductionComponent from '../components/traductionComponent.tsx';
import { useTranslation } from 'react-i18next';
import ThemeComponent from '../components/themeComponent.tsx';
import SignOutComponent from '../components/signOutComponent.tsx';
import { motion } from 'framer-motion';
import MenuComponent from '../components/menuComponent.tsx';
import { MagnifyingGlassIcon, ArrowPathIcon } from '@heroicons/react/24/solid';
import type { PostType } from '../types/PostType.ts';
import CreatePostModal from '../components/modals/createPostModal.tsx';
import Post from '../components/postComponent.tsx';
import DetailsPostModal from '../components/modals/detailsPostModal.tsx';
import ResponsePostModal from '../components/modals/responsePostModal.tsx';
import { useGetAllPost } from '../hooks/useGetAllPost.ts';
import { createPost, findPostById } from '../services/postService.ts';

const Posts = () => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    const { t } = useTranslation();

    useEffect(() => {
        fetchData().catch((error) => {
            console.error(error);
        });
    }, []);

    const fetchData = async () => {
        try {
            const response = await getProfilInfos();
            setresponseProfilInfosRegister(response);
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
        }
    };

    const accessToken: string | null = localStorage.getItem('accessToken');
    const { posts, refetch } = useGetAllPost();

    const [responseProfilInfosRegister, setresponseProfilInfosRegister] = useState<profilInfos>();
    const [showAbonnes, setAbonnes] = useState(false); // toggle entre flux/abonnes
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalOpen2, setIsModalOpen2] = useState(false);
    const [selectedPost, setSelectedPost] = useState<PostType | null>(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [isResponseModalOpen, setIsResponseModalOpen] = useState(false);
    const [formDataResponse, setFormDataResponse] = useState<{ [key: string]: string }>({});

    // Ajoute ce useState pour l'animation
    const [isIconGrowing, setIsIconGrowing] = useState(false);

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

    const [formData, setFormData] = useState<{ [key: string]: string }>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value })); // On copie tout l'éat précédent et on modifier la clef
    };

    const handleSubmit = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            if (!accessToken) return;
            await createPost(null, formData.content, accessToken);
            await refetch();
            setIsModalOpen2(false);
        } catch (error: any) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            console.log(error);
            if (error.response) alert(error.response.data.error);
        }
        setFormData({});
    };

    const handleChangeResponsePost = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormDataResponse((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmitResponsePost = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            const accessToken: string | null = localStorage.getItem('accessToken');
            if (!accessToken) return;
            if (selectedPost) {
                await createPost(selectedPost._id, formDataResponse.content, accessToken);
                await refetch();
                setIsResponseModalOpen(false);
                setIsDetailsModalOpen(true);
            }
        } catch (error: any) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            console.log(error);
            if (error.response) alert(error.response.data.error);
        }
        setFormDataResponse({});
    };

    return (
        <div className="fixed inset-0 bg-background-breezy overflow-auto">
            <div className="absolute inset-0 bg-container-breezy shadow-xl rounded-xl m-5">
                <LogoComponent />
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.3 }} className="absolute inset-0 p-5">
                    <div className="flex h-full">
                        <div className="w-[12%] h-[88%] self-end rounded-xl shadow-xl text-breezy bg-child-container-breezy overflow-hidden relative">
                            <MenuComponent />
                            <div className="absolute bottom-0 left-0">
                                <ParametersComponent onClick={() => setIsModalOpen(true)} />
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col gap-4 px-4 min-h-0">
                            <div className="flex gap-4 flex-1">
                                <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy flex self-end justify-between">
                                    <button
                                        className={`border-green-breezy border-2 rounded-md m-3 p-1 w-full cursor-pointer transition-[background-color,color,font-weight] duration-300
                                        ${!showAbonnes ? 'bg-green-breezy text-white font-bold' : 'text-breezy hover:bg-green-breezy hover:text-white hover:font-bold'}`}
                                        onClick={() => setAbonnes(false)}
                                    >
                                        {t('pages.home.middleBar.firstTopBox.flux')}
                                    </button>
                                    <button
                                        className={`border-green-breezy border-2 rounded-md m-3 p-1 w-full cursor-pointer transition-[background-color,color,font-weight] duration-300
                                        ${showAbonnes ? 'bg-green-breezy text-white font-bold' : 'text-breezy hover:bg-green-breezy hover:text-white hover:font-bold'}`}
                                        onClick={() => setAbonnes(true)}
                                    >
                                        {t('pages.home.middleBar.firstTopBox.followers')}
                                    </button>
                                </div>
                                <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy flex items-center self-end px-3 py-2">
                                    <MagnifyingGlassIcon
                                        className={`w-5 h-5 text-green-breezy m-3 cursor-pointer transition-all duration-300 ${isIconGrowing ? 'scale-150' : ''}`}
                                        onClick={() => {
                                            setIsIconGrowing(true);
                                            setTimeout(() => setIsIconGrowing(false), 300);
                                        }}
                                    />
                                    <input type="text" placeholder={t('pages.home.middleBar.secondTopBox.searchBarPlaceholder')} className="w-full bg-transparent text-breezy outline-none placeholder-gray-400 rounded" />
                                    <button
                                        type="button"
                                        className="p-2 rounded-4xl hover:bg-green-breezy/10 cursor-pointer transition duration-300"
                                        onClick={e => {
                                            const icon = (e.currentTarget.querySelector('svg') as HTMLElement);
                                            if (icon) {
                                                icon.animate(
                                                    [
                                                        { transform: 'rotate(0deg)' },
                                                        { transform: 'rotate(360deg)' }
                                                    ],
                                                    {
                                                        duration: 1000,
                                                        easing: 'ease-in-out'
                                                    }
                                                );
                                            }
                                        }}
                                    >
                                        <ArrowPathIcon className="size-6 text-green-breezy" />
                                    </button>
                                </div>
                            </div>
                            <div className="scrollbar-child-container-breezy flex-9 rounded-xl shadow-xl bg-child-container-breezy overflow-y-auto">
                                <div id="listPost">
                                    {posts
                                        .filter((post) => post.isPublished !== showAbonnes) // filtre en fonction de l'état
                                        .map((post) => (
                                            <Post
                                                key={post._id}
                                                _id={post._id}
                                                id_parent={post.id_parent}
                                                id_user={post.id_user}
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
                                                onClick={(e: React.MouseEvent<HTMLElement>) => {
                                                    openDetailsModal(e, post);
                                                }}
                                            ></Post>
                                        ))}
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4 h-full w-[20%]">
                            <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy overflow-hidden p-4 flex flex-col gap-4">
                                <div className="flex flex-col gap-4 flex-grow">
                                    <div className="flex justify-between items-center">
                                        <div className="flex">
                                            <img src={responseProfilInfosRegister?.pp} alt="Profile" className="bg-green-breezy w-25 h-25 rounded-full object-cover" />
                                            <div className="flex flex-col text-breezy ms-5 mt-5">
                                                <span className="text-3xl">{responseProfilInfosRegister?.pseudo}</span>
                                                <span>@{responseProfilInfosRegister?.at}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-start text-breezy space-x-10 text-md px-3">
                                        <div>
                                            {t('pages.home.rightSideBar.profilBox.following')}<span className="font-bold">{responseProfilInfosRegister?.nbFollower}</span>
                                        </div>
                                        <div>
                                            {t('pages.home.rightSideBar.profilBox.followers')} <span className="font-bold">{responseProfilInfosRegister?.nbSubcriber}</span>
                                        </div>
                                    </div>
                                    <div className="whitespace-pre-wrap text-breezy break-words px-3 w-full">
                                        {responseProfilInfosRegister?.bio && responseProfilInfosRegister.bio.length > 150
                                            ? responseProfilInfosRegister.bio.slice(0, 150) + '...'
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
                            <div className="flex-1 rounded-xl p-4  shadow-xl bg-child-container-breezy overflow-hidden">
                                <span className='text-breezy'>{t('pages.home.rightSideBar.profilesFollowedBox.title')}</span>
                            </div>
                        </div>
                    </div>

                    <ModalComponent isOpen={isModalOpen} height="50%" width="50%" onClose={() => setIsModalOpen(false)}>
                        <TraductionComponent />
                        <ThemeComponent />
                        <SignOutComponent />
                    </ModalComponent>
                    {isModalOpen2 && responseProfilInfosRegister && (
                        <ModalComponent isOpen={isModalOpen2} height="70%" width="50%" onClose={() => setIsModalOpen2(false)}>
                            <div className="flex justify-center">
                                <span className="text-2xl text-breezy font-bold">{t('pages.home.rightSideBar.profilBox.addAPost')}</span>
                            </div>
                            <CreatePostModal
                                handleChange={handleChange}
                                formData={formData}
                                onPostCreated={(e: React.FormEvent) => {
                                    handleSubmit(e).then();
                                }}
                            />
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
                        />
                    )}

                    {selectedPost && (
                        <ResponsePostModal
                            isOpen={isResponseModalOpen}
                            onClose={() => setIsResponseModalOpen(false)}
                            postType={selectedPost}
                            formData={formDataResponse}
                            handleChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => handleChangeResponsePost(e)}
                            handleSubmit={(e: React.FormEvent) => handleSubmitResponsePost(e)}
                        />
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Posts;
