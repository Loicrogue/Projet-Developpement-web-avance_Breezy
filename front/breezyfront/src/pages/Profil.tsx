import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

// Hooks custom
import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../hooks/useCheckIfFirstLogin';
import UpdateProfilInfos from '../components/modals/updateProfilInfos';
import DetailsPostModal from '../components/modals/detailsPostModal.tsx';
import ResponsePostModal from '../components/modals/responsePostModal.tsx';
import LogoComponent from '../components/logoComponent';
import ModalComponent from '../components/ModalComponent';
import TraductionComponent from '../components/traductionComponent';
import ThemeComponent from '../components/themeComponent';
import MenuComponent from '../components/menuComponent';
import SignOutComponent from '../components/signOutComponent.tsx';
import { useDecodeToken } from '../hooks/useGetDecodeToken.ts';
import { usePostsLogic } from '../hooks/usePostsLogic.ts';
import PostsList from '../components/PostsList.tsx';
import EditPostModal from '../components/modals/editPostModal.tsx';
import { searchUsers } from '../services/userService.ts';
import { editPost, searchTags } from '../services/postService.ts';
import type { SearchResultFill } from '../types/SearchType.ts';
import type { PostType } from '../types/PostType.ts';
import type { FormDataPost } from '../types/FormDataPost.ts';

const Profil = () => {
    // Validation et premiers accès
    useCheckValidateJWT();
    useCheckIfFirstLogin();
    const { connectedUser } = useDecodeToken();
    const [isTagOrUserTrigger, setIsTagOrUserTrigger] = useState(false);
    const [searchResults, setSearchResults] = useState<SearchResultFill[]>([]);

    const user = useDecodeToken();

    // Traduction
    const { t } = useTranslation();

    const {
        isModalOpen,
        setIsModalOpen,
        isModalOpen2,
        setIsModalOpen2,
        selectedImage,
        accessToken,
        setSelectedImage,
        closeImageModal,
        selectedPost,
        setSelectedPost,
        isDetailsModalOpen,
        setIsDetailsModalOpen,
        isResponseModalOpen,
        setIsResponseModalOpen,
        backChange,
        openDetailsModal,
        openResponseModal,
        isEditModalOpen,
        setIsEditModalOpen,
        openEditModal,
        setPosts,
        formDataEdit,
        setFormDataEdit,
        posts,
        formDataResponse,
        setFormDataResponse,
        scrollableDivRef,
        handleSubmitResponsePost,
        refetchDataProfile,
        responseProfilInfosRegister,
        handleSubscribe,
        listSubscribers,
        closeDetailsModal,
    } = usePostsLogic({ userId: user.connectedUser?.id_authentication, showAbonnes: false });

    if (connectedUser && responseProfilInfosRegister) {
        connectedUser.pathProfilPicture = responseProfilInfosRegister.pp;
        connectedUser.pseudo = responseProfilInfosRegister.pseudo;
        connectedUser.at = responseProfilInfosRegister.at;
    }

    const handleChangeResponsePost = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormDataResponse((prev) => ({ ...prev, [name]: value }));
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

    const handleChangeResponseImg = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (e.target instanceof HTMLInputElement && e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const { name } = e.target;

            setFormDataResponse((prev) => ({
                ...prev,
                [name]: file,
            }));
        }
    };

    const handleFormSubmit = async () => {
        setIsModalOpen2(false); // Fermer le modal
        await refetchDataProfile();
    };

    const handleChangeEdit = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            const { name, value } = e.target;
            contentFormat(e, value);
            setFormDataEdit((prev) => ({ ...prev, [name]: value }));
        };
    
    const handleChangeImgEdit = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (e.target instanceof HTMLInputElement && e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const { name } = e.target;
            setFormDataEdit((prev) => ({ ...prev, [name]: file, isOldImage: false }));
        }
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
            setFormDataEdit({ content: '', image: null, id: null, isOldImage: false });
        };
        

    useEffect(() => {
        if (!isEditModalOpen || !selectedPost) return;

        const loadImageAsFile = async () => {
            const isOldImage = !!selectedPost.medias;

            setFormDataEdit({
                id: selectedPost._id,
                content: selectedPost.content,
                image: null,
                isOldImage: isOldImage,
            });
        };

        loadImageAsFile().catch(console.error);
    }, [isEditModalOpen, selectedPost]);
        

    return (
        <div className="fixed inset-0 bg-background-breezy overflow-auto">
            <div className="absolute inset-0 bg-container-breezy shadow-xl rounded-xl m-5">
                <LogoComponent />
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.3 }} className="absolute inset-0 p-5">
                    <div className="flex h-full">
                        <MenuComponent onParametersClick={() => setIsModalOpen(true)} />
                        <div className="flex-1 flex flex-col gap-4 px-4 min-h-0 min-w-0">
                            {/*Profile*/}
                            <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy p-4 flex flex-col gap-4 text-breezy h-fit max-h-[90vh]">
                                <div className="flex justify-between items-center">
                                    <div className="flex">
                                        <img
                                            src={responseProfilInfosRegister?.pp ? import.meta.env.VITE_LINK_USER_SERVICE + responseProfilInfosRegister.pp : ''}
                                            alt="Profile"
                                            className="bg-green-breezy size-22 rounded-full object-cover"
                                        />
                                        <div className="flex flex-col ms-5 mt-5">
                                            <span className="text-2xl font-bold">{responseProfilInfosRegister?.pseudo}</span>
                                            <span className="text-sm text-gray-500 max-w-full">@{responseProfilInfosRegister?.at}</span>
                                        </div>
                                    </div>
                                    <button
                                        className="bg-green-breezy p-2 px-5 cursor-pointer rounded-xl self-start text-white font-bold hover:text-green-breezy hover:bg-white border-green-breezy border-2 transition duration-300"
                                        onClick={() => setIsModalOpen2(true)}
                                    >
                                        {t('pages.profil.middleBar.firstTopBox.modifyProfil')}
                                    </button>
                                </div>
                                <div className="flex justify-start text-breezy space-x-10 text-sm px-3">
                                    <div>
                                        {t('pages.profil.middleBar.firstTopBox.followers')}
                                        <span className="font-bold">{responseProfilInfosRegister?.nbFollower}</span>
                                    </div>
                                    <div>
                                        {t('pages.profil.middleBar.firstTopBox.subscribers')}
                                        <span className="font-bold">{responseProfilInfosRegister?.nbSubcriber}</span>
                                    </div>
                                </div>
                                <div className="flex-1 overflow-y-auto scrollbar-child-container-breezy whitespace-pre-wrap break-words px-3 w-full text-sm min-h-[60px]">
                                    {responseProfilInfosRegister?.bio?.replace(/(\r\n|\n|\r)/gm, '')}
                                </div>
                            </div>
                            {/*Posts*/}
                            <div className="scrollbar-child-container-breezy flex-2 rounded-xl shadow-xl bg-child-container-breezy overflow-y-auto" id="scrollableDiv" ref={scrollableDivRef}>
                                <div id="listPost">
                                    <PostsList
                                        posts={posts.filter((post) => post.isPublished)}
                                        onOpenDetails={openDetailsModal}
                                        onImageClick={setSelectedImage}
                                        onOpenEdit={openEditModal}
                                        onOpenResponse={openResponseModal}
                                        listSubscribers={listSubscribers}
                                        connectedUser={connectedUser}
                                        handleSubscribe={handleSubscribe}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="relative w-[15%] h-[88%] self-end rounded-xl shadow-xl bg-child-container-breezy overflow-hidden" />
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
                                <span className="text-2xl text-breezy font-bold">{t('pages.profilRegister.title')}</span>
                            </div>
                            <UpdateProfilInfos actualProfilInfos={responseProfilInfosRegister} onClose={handleFormSubmit} />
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
                                handleChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => handleChangeResponsePost(e)}
                                handleSubmit={(e: React.FormEvent) => handleSubmitResponsePost(e)}
                                handleChangeImg={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => handleChangeResponseImg(e)}
                                handleSubscribe={handleSubscribe}
                                isTagOrUserTrigger={isTagOrUserTrigger}
                                searchResults={searchResults}
                                fillPreviewResponse={fillPreviewResponse}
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
                </motion.div>
            </div>
        </div>
    );
};

export default Profil;
