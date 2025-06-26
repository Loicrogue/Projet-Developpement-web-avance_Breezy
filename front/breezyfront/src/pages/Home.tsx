import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

import { MagnifyingGlassIcon, ArrowPathIcon } from '@heroicons/react/24/solid';

// Types
import type { PostType } from '../types/PostType';

// Hooks custom
import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../hooks/useCheckIfFirstLogin';

// Services

// Components
import LogoComponent from '../components/logoComponent';
import ModalComponent from '../components/ModalComponent';
import TraductionComponent from '../components/traductionComponent';
import ThemeComponent from '../components/themeComponent';
import MenuComponent from '../components/menuComponent';
import CreatePostModal from '../components/modals/createPostModal';
import DetailsPostModal from '../components/modals/detailsPostModal';
import ResponsePostModal from '../components/modals/responsePostModal';
import { createPost, searchTags, editPost } from '../services/postService.ts';
import { SearchBar } from '../components/searchBar';
import ViewAnotherUserProfil from '../components/modals/viewAnotherUserProfil.tsx';
import type { FormDataPost } from '../types/FormDataPost.ts';
import { useTranslation } from 'react-i18next';
import { useDecodeToken } from '../hooks/useGetDecodeToken.ts';
import { searchUsers } from '../services/userService.ts';
import { usePostsLogic } from '../hooks/usePostsLogic.ts';
import type { SearchResultFill } from '../types/SearchType.ts';
import UserFolSub from '../components/UserFolSub.tsx';
import ViewPostsFromTag from '../components/modals/viewPostsFromTag.tsx';
import PostsList from '../components/PostsList.tsx';
import { useNavigate } from 'react-router-dom';
import SignOutComponent from '../components/signOutComponent.tsx';
import EditPostModal from '../components/modals/editPostModal.tsx';

const Home = () => {
    // Validation et premiers accès
    useCheckValidateJWT();
    useCheckIfFirstLogin();
    const { connectedUser } = useDecodeToken();
    const { t } = useTranslation();
    const navigate = useNavigate();

    const [showAbonnes, setAbonnes] = useState(false);

    const {
        isModalOpen,
        setIsModalOpen,
        isModalOpen2,
        setIsModalOpen2,
        setSelectedImage,
        selectedImage,
        closeImageModal,
        accessToken,
        selectedPost,
        setSelectedPost,
        isDetailsModalOpen,
        setIsDetailsModalOpen,
        isResponseModalOpen,
        setIsResponseModalOpen,
        isEditModalOpen,
        setIsEditModalOpen,
        backChange,
        openDetailsModal,
        openResponseModal,
        openEditModal,
        posts,
        setPosts,
        formDataResponse,
        setFormDataResponse,
        formDataEdit,
        setFormDataEdit,
        scrollableDivRef,
        handleSubmitResponsePost,
        responseProfilInfosRegister,
        isModalOpenTag,
        setisModalOpenTag,
        listSubscribers,
        handleSubscribe,
        isIconGrowing,
        setIsIconGrowing,
        resetPagination,
        closeDetailsModal,
    } = usePostsLogic({ userId: 0, showAbonnes: showAbonnes });

    if (connectedUser && responseProfilInfosRegister) {
        connectedUser.pathProfilPicture = responseProfilInfosRegister.pp;
        connectedUser.pseudo = responseProfilInfosRegister.pseudo;
        connectedUser.at = responseProfilInfosRegister.at;
    }

    // States principaux
    const [isTagOrUserTrigger, setIsTagOrUserTrigger] = useState(false);
    const [searchResults, setSearchResults] = useState<SearchResultFill[]>([]);

    const [selectedResultSearchBar, setSelectedResultSearchBarUser] = useState<number>();
    const [selectedResultSearchBarTag, setSelectedResultSearchBarTag] = useState<string>();

    const [isModalOpen3, setIsModalOpen3] = useState(false);

    const [formData, setFormData] = useState<FormDataPost>({
        id: null,
        content: '',
        image: null,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        contentFormat(e, value);
        setFormData((prev) => ({ ...prev, [name]: value })); // On copie tout l'éat précédent et on modifier la clef
    };

    const handleChangeResponse = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        contentFormat(e, value);
        setFormDataResponse((prev) => ({ ...prev, [name]: value })); // On copie tout l'éat précédent et on modifier la clef
    };


    const handleChangeEdit = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        contentFormat(e, value);
        setFormDataEdit((prev) => ({ ...prev, [name]: value }));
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

    const fillPreview = (nameEntry: string, start: number, end: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = e.target.value;
        const newValue = value.slice(0, start) + nameEntry + value.slice(end);
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: newValue,
        }));
        setIsTagOrUserTrigger(false);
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

    const handleChangeImg = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (e.target instanceof HTMLInputElement && e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const { name } = e.target;
            setFormData((prev) => ({ ...prev, [name]: file }));
        }
    };

    const handleChangeImgResponse = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (e.target instanceof HTMLInputElement && e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const { name } = e.target;
            setFormDataResponse((prev) => ({ ...prev, [name]: file }));
        }
    };
    
    const handleChangeImgEdit = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (e.target instanceof HTMLInputElement && e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const { name } = e.target;
            setFormDataEdit((prev) => ({ ...prev, [name]: file, isOldImage: false }));
        }
    };

    useEffect(() => {
        if (!isEditModalOpen || !selectedPost) return;

        const loadImageAsFile = async () => {
            const isOldImage = selectedPost.medias ? true : false;
            
            setFormDataEdit({
            id: selectedPost._id,
            content: selectedPost.content,
            image: null,
            isOldImage: isOldImage
            });
        };

    loadImageAsFile();
    }, [isEditModalOpen, selectedPost]);

    // Fonction de récupération des infos profil

    const handleSubmit = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            if (!accessToken) return;

            const response = await createPost(null, formData.content, formData.image, accessToken);
            const newPost = (response as { post: PostType }).post;

            setPosts((prevPosts) => [newPost, ...prevPosts]);
            setIsModalOpen2(false);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.log(error);
            if (error.response) alert(error.response.data.error);
            else alert(error.message || 'Une erreur inconnue est survenue');
        }
        setFormData({ content: '', image: null, id:null });
    };
    
    const handleSubmitEdit = async (e: React.FormEvent) => {
    try {
        e.preventDefault();
        if (!accessToken) return;
        const response = await editPost(null, formDataEdit.content, formDataEdit.isOldImage, formDataEdit.image, formDataEdit.id, accessToken);
        const newEditPost = (response as { post: PostType }).post;
        setPosts((prevPosts) => prevPosts.map((p) => (p._id === newEditPost._id ? newEditPost : p)));
        setIsEditModalOpen(false);
        
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.log(error);
        if (error.response) alert(error.response.data.error);
        else alert(error.message || 'Une erreur inconnue est survenue');
    }
    setFormData({ content: '', image: null, id: null });
};

    // Handlers formulaire réponse post

    const handleSearchSelect = (id: number, type: string, name: string) => {
        if (type === 'user') {
            setSelectedResultSearchBarUser(id);
            setIsModalOpen3(true);
        }
        if (type === 'tag') {
            setisModalOpenTag(true);
            setSelectedResultSearchBarTag(name.slice(1));
        }
    };

    const handleOpenProfilFromSub = async (e: React.MouseEvent<HTMLDivElement, MouseEvent>, id_authentication: number | undefined) => {
        e.preventDefault();
        setSelectedResultSearchBarUser(id_authentication);
        setIsModalOpen3(true);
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
                                        className={`border-green-breezy text-breezy border-2 rounded-md m-3 p-1 w-full cursor-pointer transition-[background-color,color,font-weight] duration-300
                                        ${!showAbonnes ? 'bg-green-breezy text-white font-bold' : 'text-black hover:bg-green-breezy hover:text-white hover:font-bold'}`}
                                        onClick={() => {
                                            resetPagination();
                                            setAbonnes(false);
                                        }}
                                    >
                                        {t('pages.home.middleBar.firstTopBox.flux')}
                                    </button>
                                    <button
                                        className={`border-green-breezy text-breezy border-2 rounded-md m-3 p-1 w-full cursor-pointer transition-[background-color,color,font-weight] duration-300
                                        ${showAbonnes ? 'bg-green-breezy text-white font-bold' : 'text-black hover:bg-green-breezy hover:text-white hover:font-bold'}`}
                                        onClick={() => {
                                            resetPagination();
                                            setAbonnes(true);
                                        }}
                                    >
                                        {t('pages.home.middleBar.firstTopBox.followers')}
                                    </button>
                                </div>
                                <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy flex items-center self-end px-3 py-2">
                                    <MagnifyingGlassIcon
                                        className={`w-5 h-5 text-green-breezy rounded hover:bg-green-breezy/10 m-3 cursor-pointer transition-all duration-300 ${isIconGrowing ? 'scale-160' : ''}`}
                                        onClick={() => {
                                            setIsIconGrowing(true);
                                            setTimeout(() => setIsIconGrowing(false), 300);
                                        }}
                                    />
                                    <SearchBar searchUsers={true} searchTags={true} onSelect={handleSearchSelect} />
                                    <button
                                        type="button"
                                        className="p-2 rounded-4xl hover:bg-green-breezy/10 cursor-pointer transition duration-300"
                                        onClick={(e) => {
                                            const icon = e.currentTarget.querySelector('svg') as unknown as HTMLElement;
                                            if (icon) {
                                                icon.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], {
                                                    duration: 1000,
                                                    easing: 'ease-in-out',
                                                });
                                            }
                                            setTimeout(() => navigate(0), 1000);
                                        }}
                                    >
                                        <ArrowPathIcon className="size-6 text-green-breezy" />
                                    </button>
                                </div>
                            </div>
                            <div className="scrollbar-child-container-breezy flex-9 rounded-xl shadow-xl bg-child-container-breezy overflow-y-auto" id="scrollableDiv" ref={scrollableDivRef}>
                                <div id="listPost">
                                    
                                    <PostsList
                                        posts={posts.filter((post) => post.isPublished)}
                                        filterCondition={showAbonnes}
                                        onOpenDetails={openDetailsModal}
                                        onImageClick={setSelectedImage}
                                        onOpenResponse={openResponseModal}
                                        onOpenEdit={openEditModal}
                                        listSubscribers={listSubscribers}
                                        connectedUser={connectedUser}
                                        handleSubscribe={handleSubscribe}
                                        closeDetailsModal={closeDetailsModal}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4 h-full w-[20%]">
                            <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy overflow-hidden p-4 flex flex-col gap-4">
                                <div className="flex flex-col gap-4 flex-grow overflow-auto scrollbar-child-container-breezy">
                                    <img
                                        src={responseProfilInfosRegister?.pp ? import.meta.env.VITE_LINK_USER_SERVICE + responseProfilInfosRegister.pp : ''}
                                        alt="Profile"
                                        className="bg-green-breezy w-24 h-24 rounded-full object-cover"
                                    />
                                    <div className="flex flex-col">
                                        <span className="text-3xl text-breezy font-semibold mt-1 max-w-full" title={responseProfilInfosRegister?.pseudo}>
                                            {responseProfilInfosRegister?.pseudo}
                                        </span>
                                        <span className="text-sm text-gray-500 max-w-full" title={responseProfilInfosRegister?.at}>
                                            @{responseProfilInfosRegister?.at}
                                        </span>
                                    </div>
                                    <div className="flex justify-start space-x-10 text-md px-3">
                                        <div className="text-breezy">
                                            {t('pages.home.rightSideBar.profilBox.followers')} <span className="font-bold">{responseProfilInfosRegister?.nbFollower}</span>
                                        </div>
                                        <div className="text-breezy">
                                            {t('pages.home.rightSideBar.profilBox.subscribers')} <span className="font-bold">{responseProfilInfosRegister?.nbSubcriber}</span>
                                        </div>
                                    </div>
                                    <div className="whitespace-pre-wrap break-words px-3 w-full text-breezy">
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
                            <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy overflow-hidden p-4 flex flex-col gap-4">
                                <span className="text-xl text-breezy">{t('pages.home.rightSideBar.profilesFollowedBox.title')}</span>
                                <div className="flex flex-col gap-4 flex-grow overflow-auto scrollbar-child-child-container-breezy bg-child-child-container-breezy rounded-xl">
                                    <div className="flex flex-col flex-grow items-start mt-4 px-3 gap-2 w-full">
                                        {listSubscribers && listSubscribers.length > 0 ? (
                                            listSubscribers.map((sub) => (
                                                <React.Fragment key={sub.id_authentication}>
                                                    <UserFolSub
                                                        id_authentication={sub.id_authentication}
                                                        pseudo={sub.pseudo}
                                                        pathProfilPicture={sub.pathProfilPicture}
                                                        at={sub.at}
                                                        handleOpenProfilFromSub={handleOpenProfilFromSub}
                                                    />
                                                    <span className="border-1 border-gray-300 w-full"></span>
                                                </React.Fragment>
                                            ))
                                        ) : (
                                            <span className="text-breezy text-center mt-5 w-full">{t('pages.home.rightSideBar.profilesFollowedBox.noFollowers')}</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ModalComponent isOpen={isModalOpen} height="auto" width="50%" onClose={() => setIsModalOpen(false)}>
                        <TraductionComponent />
                        <ThemeComponent />
                        <SignOutComponent />
                    </ModalComponent>

                    {isModalOpen2 && responseProfilInfosRegister && (
                        <ModalComponent
                            isOpen={isModalOpen2}
                            height="auto"
                            width="50%"
                            onClose={() => {
                                closeDetailsModal();
                                setIsModalOpen2(false);
                            }}
                        >
                            <div className="flex justify-center">
                                <span className="text-2xl text-breezy font-bold"> {t('pages.home.rightSideBar.profilBox.addAPost')}</span>
                            </div>
                            <CreatePostModal
                                handleChange={handleChange}
                                handleChangeImg={handleChangeImg}
                                formData={formData}
                                onPostCreated={(e: React.FormEvent) => {
                                    handleSubmit(e).then();
                                }}
                            />
                            {isTagOrUserTrigger && (
                                <ul className="absolute z-10 mt-1 w-full bg-child-container-breezy border border-gray-200 rounded shadow-lg max-h-60 overflow-y-auto text-breezy hover:text-black">
                                    {searchResults.map((result, index) => (
                                        <li
                                            key={`${result.name}-${index}`}
                                            onClick={() => fillPreview(result.name, result.start, result.end, result.inputRef)}
                                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                        >
                                            {result.name}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </ModalComponent>
                    )}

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
                                onOpenEditModal={openEditModal}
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
                                handleChange={handleChangeResponse}
                                handleSubmit={handleSubmitResponsePost}
                                handleChangeImg={handleChangeImgResponse}
                                isTagOrUserTrigger={isTagOrUserTrigger}
                                searchResults={searchResults}
                                fillPreviewResponse={fillPreviewResponse}
                                handleSubscribe={handleSubscribe}
                            />
                        </ModalComponent>
                    )}

                    {selectedPost && (
                        <ModalComponent isOpen={isEditModalOpen} height="75%" width="50%" onClose={() => setIsEditModalOpen(false)}>
                            <EditPostModal
                                isOpen={isEditModalOpen}
                                onClose={() => setIsEditModalOpen(false)}
                                postType={selectedPost}
                                formData={formDataEdit}
                                isSub={listSubscribers?.some((s) => s.id_authentication === selectedPost.creator.id_authentication) || false}
                                handleChange={handleChangeEdit}
                                handleSubmit={handleSubmitEdit}
                                handleChangeImg={handleChangeImgEdit}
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
                            {selectedImage.slice(-3) == "mp4" 
                                ? 
                                <video
                                    src={selectedImage}
                                    className="max-w-full max-h-[90vh] rounded-xl"
                                    controls
                                    muted
                                    playsInline
                                />
                                : 
                                <img src={selectedImage} alt="media-fullscreen" className="max-w-full max-h-[90vh] rounded-xl" />
                            }
                            </div>
                        </ModalComponent>
                    )}

                    {isModalOpen3 && selectedResultSearchBar !== undefined && (
                        <ModalComponent
                            isOpen={isModalOpen3}
                            height="90%"
                            width="50%"
                            onClose={() => {
                                closeDetailsModal();
                                setIsModalOpen3(false);
                            }}
                        >
                            <ViewAnotherUserProfil idUser={selectedResultSearchBar} />
                        </ModalComponent>
                    )}

                    {isModalOpenTag && selectedResultSearchBarTag && (
                        <ModalComponent
                            isOpen={isModalOpenTag}
                            height="90%"
                            width="50%"
                            onClose={() => {
                                closeDetailsModal();
                                setisModalOpenTag(false);
                            }}
                            canScroll={false}
                        >
                            <ViewPostsFromTag name={selectedResultSearchBarTag} />
                        </ModalComponent>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Home;
