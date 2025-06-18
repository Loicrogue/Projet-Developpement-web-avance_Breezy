import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../hooks/useCheckIfFirstLogin';
import { useState, useEffect } from 'react';
import { getProfilInfos } from '../services/profilService';
import { getPostByUserId } from '../services/postService';
import type { profilInfos } from '../types/ProfilType';
import type { Post } from '../types/PostType';
import UpdateProfilInfos from '../components/modals/updateProfilInfos';
import LogoComponent from '../components/logoComponent.tsx';
import ParametersComponent from '../components/parametersComponent.tsx';
import ModalComponent from '../components/ModalComponent.tsx';
import TraductionComponent from '../components/traductionComponent.tsx';
import ThemeComponent from '../components/themeComponent.tsx';
import { HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import { ChatBubbleOvalLeftEllipsisIcon } from '@heroicons/react/24/outline';
import { EllipsisHorizontalIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import MenuComponent from '../components/menuComponent.tsx';
import React from 'react';
import { SearchBar } from '../components/searchBar.tsx';
import ViewAnotherUserProfil from '../components/modals/viewAnotherUserProfil.tsx';

const Profil = () => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    const [responseProfilInfosRegister, setresponseProfilInfosRegister] = useState<profilInfos>();
    const [responsePostRegister, setResponsePostRegister] = useState<Post[]>([]);
    const [showBrouillon, setShowBrouillon] = useState(false); // toggle entre brouillon/publication
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalOpen2, setIsModalOpen2] = useState(false);
    const [isModalOpen3, setIsModalOpen3] = useState(false);
    const [likedPosts, setLikedPosts] = useState<{ [key: string]: boolean }>({});
    const [selectedResultSearchBar, setselectedResultSearchBar] = useState<number>();

    const toggleLike = (postId: string) => {
        setLikedPosts((prev) => ({
            ...prev,
            [postId]: !prev[postId],
        }));
    };

    const fetchData = async () => {
        try {
            const response = await getProfilInfos();
            setresponseProfilInfosRegister(response);

            const responsePost = await getPostByUserId();
            console.log('posts: ', responsePost);
            setResponsePostRegister(responsePost);
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
        }
    };

    const handleFormSubmit = () => {
        setIsModalOpen2(false); // Fermer le modal
        fetchData().catch((error) => {
            console.error(error);
        });
    };

    const handleSearchSelect = (id: number, type: string) => {
    console.log("la il passe");
    if (type === 'user') {
        setselectedResultSearchBar(id);
        setIsModalOpen3(true);
    }
};

    useEffect(() => {
        fetchData().catch((error) => {
            console.error(error);
        });
    }, []);

    return (
        <div className="fixed inset-0 bg-background-breezy overflow-auto">
            <div className="absolute inset-0 bg-container-breezy shadow-xl rounded-xl m-5">
                <LogoComponent />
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
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.3 }} className="absolute inset-0 p-5">
                    <div className="flex h-full">
                        <div className="w-[12%] h-[88%] self-end rounded-xl shadow-xl bg-child-container-breezy overflow-hidden relative">
                            <MenuComponent />
                            <div className="absolute bottom-0 left-0">
                                <ParametersComponent onClick={() => setIsModalOpen(true)} />
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col gap-4 px-4 min-h-0 min-w-0">
                           <SearchBar searchUsers={true} searchTags={true} onSelect={handleSearchSelect}/>
                            {isModalOpen3 && selectedResultSearchBar && (
                                <ModalComponent isOpen={isModalOpen3} height="70%" width="50%" onClose={() => setIsModalOpen3(false)}>
                                    <div className="flex justify-center">
                                        <span className="text-2xl font-bold"></span>
                                    </div>
                                    <ViewAnotherUserProfil idUser={selectedResultSearchBar} />
                                </ModalComponent>
                            )}
                            <div className="flex gap-4 flex-1  max-h-[35%]">
                                <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy overflow-hidden p-4 flex flex-col gap-4">
                                    <div className="flex justify-between items-center">
                                        <div className="flex">
                                            <img src={responseProfilInfosRegister?.pp} alt="Profile" className="bg-green-breezy w-25 h-25 rounded-full object-cover" />
                                            <div className="flex flex-col ms-5 mt-5">
                                                <span className="text-3xl">{responseProfilInfosRegister?.pseudo}</span>
                                                <span>@{responseProfilInfosRegister?.at}</span>
                                            </div>
                                        </div>
                                        <button
                                            className="bg-green-breezy p-2 px-5 cursor-pointer rounded-xl self-start text-white font-bold hover:text-green-breezy hover:bg-white border-green-breezy border-2 transition duration-300"
                                            onClick={() => setIsModalOpen2(true)}
                                        >
                                            Modifier le profil
                                        </button>
                                    </div>
                                    <div className="flex justify-start space-x-10 text-md px-3">
                                        <div>
                                            Followers : <span className="font-bold">{responseProfilInfosRegister?.nbFollower}</span>
                                        </div>
                                        <div>
                                            Subscribers : <span className="font-bold">{responseProfilInfosRegister?.nbSubcriber}</span>
                                        </div>
                                    </div>
                                    <div className="whitespace-pre-wrap break-words px-3 w-full max-w-full min-w-0">{responseProfilInfosRegister?.bio}</div>
                                </div>
                                <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy flex self-end justify-between overflow-hidden">
                                    <button
                                        className={`border-green-breezy border-2 rounded-md m-3 p-1 w-full cursor-pointer transition-[background-color,color,font-weight] duration-300
                                        ${!showBrouillon ? 'bg-green-breezy text-white font-bold' : 'text-black hover:bg-green-breezy hover:text-white hover:font-bold'}`}
                                        onClick={() => setShowBrouillon(false)}
                                    >
                                        Posté
                                    </button>
                                    <button
                                        className={`border-green-breezy border-2 rounded-md m-3 p-1 w-full cursor-pointer transition-[background-color,color,font-weight] duration-300
                                        ${showBrouillon ? 'bg-green-breezy text-white font-bold' : 'text-black hover:bg-green-breezy hover:text-white hover:font-bold'}`}
                                        onClick={() => setShowBrouillon(true)}
                                    >
                                        Brouillon
                                    </button>
                                </div>
                            </div>
                            <div className="scrollbar-child-container-breezy flex-2 rounded-xl shadow-xl bg-child-container-breezy overflow-y-auto">
                                <div id="listPost">
                                    {responsePostRegister
                                        .filter((post) => post.isPublished !== showBrouillon) // filtre en fonction de l'état
                                        .map((post) => (
                                            <div key={post._id} className="card">
                                                <div className="flex items-start gap-4 cursor-pointer rounded-xl">
                                                    <img src="" alt="Profile" className="bg-green-breezy w-16 h-16 min-w-16 min-h-16 rounded-full object-cover" />
                                                    <div className="flex flex-col w-full max-w-4xl relative">
                                                        <button className="absolute top-0 right-0 p-1 rounded-4xl text-green-breezy hover:bg-green-breezy/10 cursor-pointer transition duration-300">
                                                            <EllipsisHorizontalIcon className="size-7" />
                                                        </button>
                                                        <span className="text-xl font-semibold">Pseudo</span>
                                                        <div className="flex items-center mt-1">
                                                            <span className="text-sm text-gray-500">@At</span>
                                                            <button className="border-green-breezy border-2 rounded-md text-sm cursor-pointer px-3 ms-2 text-green-breezy hover:bg-green-breezy hover:text-white transition duration-300">
                                                                Sabonner
                                                            </button>
                                                        </div>
                                                        <span className="mt-2 text-base break-words whitespace-pre-wrap">{post.content}</span>
                                                        <div className="flex gap-3">
                                                            <div className="flex items-center mt-2">
                                                                <button>
                                                                    <ChatBubbleOvalLeftEllipsisIcon className="text-black hover:text-green-breezy size-6 cursor-pointer" />
                                                                </button>
                                                                <span className="ms-1">TODO</span>
                                                            </div>
                                                            <div className="flex items-center mt-2">
                                                                <button onClick={() => toggleLike(post._id)} aria-label={likedPosts[post._id] ? 'Unlike' : 'Like'} className="focus:outline-none">
                                                                    {likedPosts[post._id] ? (
                                                                        <HeartIconSolid className="text-green-breezy size-6 cursor-pointer" />
                                                                    ) : (
                                                                        <HeartIcon className="size-6 cursor-pointer text-black hover:text-green-breezy" />
                                                                    )}
                                                                </button>
                                                                <span className="ms-1">{post.nbLike}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <span className="border-gray-300 border-1 mt-5" />
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </div>
                        <div className="relative w-[15%] h-[88%] self-end rounded-xl shadow-xl bg-child-container-breezy overflow-hidden" />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Profil;
