import React, { useState, useEffect, useRef } from 'react';
import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../hooks/useCheckIfFirstLogin';
import { getProfilInfos, subscribe } from '../services/profilService';
import type { profilInfos } from '../types/ProfilType';
import LogoComponent from '../components/logoComponent.tsx';
import ModalComponent from '../components/ModalComponent.tsx';
import TraductionComponent from '../components/traductionComponent.tsx';
import ThemeComponent from '../components/themeComponent.tsx';
import { motion } from 'framer-motion';
import MenuComponent from '../components/menuComponent.tsx';
import { MagnifyingGlassIcon, ArrowPathIcon } from '@heroicons/react/24/solid';
import type { PostType } from '../types/PostType.ts';
import CreatePostModal from '../components/modals/createPostModal.tsx';
import Post from '../components/postComponent';
import DetailsPostModal from '../components/modals/detailsPostModal';
import ResponsePostModal from '../components/modals/responsePostModal';
import { useGetAllPost } from '../hooks/useGetAllPost.ts';
import { createPost, findPostById, searchTags } from '../services/postService.ts';
import { SearchBar } from '../components/searchBar';
import ViewAnotherUserProfil from '../components/modals/viewAnotherUserProfil.tsx';
import ViewPostsFromTag from '../components/modals/viewPostsFromTag.tsx';
import type { FormDataPost } from '../types/FormDataPost.ts';
import { useTranslation } from 'react-i18next';
import { useSearch } from '../hooks/useSearch.ts';
import { searchUsers } from '../services/userService.ts';
import type { SearchResultFill } from '../types/SearchType.ts';
import { useDecodeToken } from '../hooks/useGetDecodeToken.ts';
import type { UserType } from '../types/UserType.ts';
import type { LinkedUser } from '../types/LinkedUserType.ts';
import { useGetDataProfile } from '../hooks/useGetDataProfile.ts';
import { useGetListSubscriber } from '../hooks/useGetListSubscriber.ts';
import UserFolSub from '../components/UserFolSub.tsx';

const Home = () => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();
    const { connectedUser } = useDecodeToken();
    const { t } = useTranslation();
    const { listSubscribers, refetchListSubscribers } = useGetListSubscriber(connectedUser?.id_authentication);
    console.log(listSubscribers)
    
    const { responseProfilInfosRegister, refetchDataProfile } = useGetDataProfile();

    if(connectedUser && responseProfilInfosRegister){
        connectedUser.pathProfilPicture = responseProfilInfosRegister.pp;
        connectedUser.pseudo = responseProfilInfosRegister.pseudo;
        connectedUser.at = responseProfilInfosRegister.at;
    }
    

    const accessToken: string | null = localStorage.getItem('accessToken');
    const { posts, refetch } = useGetAllPost();

    const [showAbonnes, setAbonnes] = useState(false); // toggle entre flux/abonnes
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalOpen2, setIsModalOpen2] = useState(false);
    const [isModalOpenUser, setIsModalOpenUser] = useState(false);
    const [isModalOpenTag, setIsModalOpenTag] = useState(false);
    
    const [selectedPost, setSelectedPost] = useState<PostType | null>(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [isResponseModalOpen, setIsResponseModalOpen] = useState(false);
    const [isTagOrUserTrigger, setIsTagOrUserTrigger] = useState(false);
    const [searchResults, setSearchResults] = useState<SearchResultFill[]>([]);

    const [selectedResultSearchBar, setSelectedResultSearchBarUser] = useState<number>(); 
    const [selectedResultSearchBarTag, setSelectedResultSearchBarTag] = useState<string>();

    const [formData, setFormData] = useState<FormDataPost>({
        content: '',
        image: null
    });
    const [formDataResponse, setFormDataResponse] = useState<FormDataPost>({
        content: '',
        image: null
    });
    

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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        contentFormat(e, value);
        setFormData((prev) => ({ ...prev, [name]: value })); // On copie tout l'éat précédent et on modifier la clef
    };

    const fillPreview = (nameEntry : string, start :number, end :number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = e.target.value;
        const newValue = value.slice(0, start) + nameEntry + value.slice(end);
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: newValue
        }));
        setIsTagOrUserTrigger(false);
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
    
    const handleChangeImg = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (e.target instanceof HTMLInputElement && e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const { name } = e.target;

            setFormData(prev => ({
                ...prev,
                [name]: file,
            }));
        }
    };

    const handleSubmit = async(e: React.FormEvent) => {
        try{
            e.preventDefault();
            if(!accessToken) return;

            await createPost(null, formData.content, formData.image, accessToken);
            await refetch();
            setIsModalOpen2(false);
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        catch(error: any){
            console.log(error)
            if(error.response) alert(error.response.data.error);
        }
        setFormData({content: "", image: null});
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

            setFormDataResponse(prev => ({
                ...prev,
                [name]: file,
            }));
        }
    };

    const handleSubmitResponsePost = async(e: React.FormEvent) => {
        try{
            e.preventDefault();
            const accessToken: string | null = localStorage.getItem('accessToken');
            if(!accessToken) return;
            if(selectedPost){
                await createPost(selectedPost._id, formDataResponse.content, formDataResponse.image, accessToken);
                await refetch();
                setIsResponseModalOpen(false); 
                setIsDetailsModalOpen(true); 
            }
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        catch(error: any){
            console.log(error)
            if(error.response) alert(error.response.data.error);
        }
        setFormDataResponse({content: "", image: null});
    };

    const handleSearchSelect = (id: number, type: string, name: string) => {
        if (type === 'user') {
            setIsModalOpenUser(true);
            setSelectedResultSearchBarUser(id);
        }
        if (type === 'tag') {
            setIsModalOpenTag(true);
            setSelectedResultSearchBarTag(name.slice(1));
        }
    };

    const handleSubscribe = async (e: React.MouseEvent<HTMLButtonElement>, connectedUser: UserType | undefined, creator: LinkedUser) => {
        e.stopPropagation();
        console.log("connectedUser", connectedUser)
        console.log("creator", creator)
        await subscribe(connectedUser, creator);
        await refetchDataProfile();
        await refetchListSubscribers();
    }

    const handleOpenProfilFromSub = async (e: React.MouseEvent<HTMLDivElement, MouseEvent>, id_authentication: number | undefined) => {
        e.preventDefault();
        setselectedResultSearchBar(id_authentication);
        setIsModalOpen3(true);
    }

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
                            <div className="scrollbar-child-container-breezy flex-9 rounded-xl shadow-xl bg-child-container-breezy overflow-y-auto">
                                <div id="listPost">
                                    {posts
                                        .filter((post) => post.isPublished !== showAbonnes) // filtre en fonction de l'état
                                        .map((post) => (
                                            <Post
                                                key={post._id}
                                                _id={post._id}
                                                id_parent={post.id_parent}
                                                id_authentication={post.id_authentication}
                                                content={post.content}
                                                isDetail={false}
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
                                                handleSubscribe={(e: React.MouseEvent<HTMLButtonElement>)=>{handleSubscribe(e, connectedUser, post.creator)}}
                                            />
                                        ))}
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4 h-full w-[20%]">
                            <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy overflow-hidden p-4 flex flex-col gap-4">
                                <div className="flex flex-col gap-4 flex-grow">
                                    <div className="flex justify-between items-center">
                                        <div className="flex">
                                            <img src={responseProfilInfosRegister && responseProfilInfosRegister.pp ? import.meta.env.VITE_LINK_USER_SERVICE + responseProfilInfosRegister.pp : ''} alt="Profile" className="bg-green-breezy w-25 h-25 rounded-full object-cover" />
                                            <div className="flex flex-col ms-5 mt-5">
                                                <span className="text-3xl">{responseProfilInfosRegister?.pseudo}</span>
                                                <span>@{responseProfilInfosRegister?.at}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-start space-x-10 text-md px-3">
                                        <div>
                                            {t('pages.home.rightSideBar.profilBox.followers')} <span className="font-bold">{responseProfilInfosRegister?.nbFollower}</span>
                                        </div>
                                        <div>
                                            {t('pages.home.rightSideBar.profilBox.subscribers')} <span className="font-bold">{responseProfilInfosRegister?.nbSubcriber}</span>
                                        </div>
                                    </div>
                                    <div className="whitespace-pre-wrap break-words px-3 w-full">
                                        {responseProfilInfosRegister?.bio && responseProfilInfosRegister.bio.length > 150
                                            ? responseProfilInfosRegister.bio.slice(0, 150) + '...'
                                            : responseProfilInfosRegister?.bio}
                                    </div>
                                </div>
                                <button
                                    className="bg-green-breezy p-2 px-5 cursor-pointer rounded-xl self-end text-white font-bold hover:text-green-breezy hover:bg-white border-green-breezy border-2 transition duration-300 mt-auto"
                                    onClick={() => setIsModalOpen2(true)}
                                >
                                    Ajouter un post
                                </button>
                            </div>
                            <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy overflow-hidden">
                                <h2>Compte suivi (changer Langue)</h2>
                                {listSubscribers && listSubscribers
                                    .map((sub) => (
                                        <UserFolSub 
                                            key={sub.id_authentication}
                                            id_authentication={sub.id_authentication}
                                            pseudo={sub.pseudo}
                                            pathProfilPicture={sub.pathProfilPicture}
                                            at={sub.at}
                                            handleOpenProfilFromSub={handleOpenProfilFromSub}>
                                        </UserFolSub>
                                ))}
                            </div>
                        </div>
                    </div>

                    <ModalComponent isOpen={isModalOpen} height="50%" width="50%" onClose={() => setIsModalOpen(false)}>
                        <TraductionComponent />
                        <ThemeComponent />
                    </ModalComponent>
                    {isModalOpen2 && responseProfilInfosRegister && (
                        <ModalComponent isOpen={isModalOpen2} height="50%" width="50%" onClose={() => setIsModalOpen2(false)}>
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
                            {isTagOrUserTrigger && (
                                <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded shadow-lg max-h-60 overflow-y-auto text-breezy">
                                        {searchResults.map((result, index) => (
                                            <li key={`${result.name}-${index}`} onClick={() => fillPreview(result.name, result.start, result.end, result.inputRef)} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                {result.name}
                                            </li>
                                        ))}
                                </ul>
                            )}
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
                            handleChange={handleChangeResponsePost}
                            handleSubmit={handleSubmitResponsePost}
                            handleChangeImg={handleChangeResponseImg}
                            isTagOrUserTrigger={isTagOrUserTrigger}
                            searchResults={searchResults}
                            fillPreviewResponse={fillPreviewResponse}
                            handleSubscribe={handleSubscribe}
                        />
                    )}

                    {isModalOpenUser && selectedResultSearchBar && (
                        <ModalComponent isOpen={isModalOpenUser} height="70%" width="50%" onClose={() => setIsModalOpenUser(false)}>
                            <div className="flex justify-center">
                                <span className="text-2xl font-bold"></span>
                            </div>
                            <ViewAnotherUserProfil idUser={selectedResultSearchBar} />
                        </ModalComponent>
                    )}

                    {isModalOpenTag && selectedResultSearchBarTag && (
                        <ModalComponent isOpen={isModalOpenTag} height="70%" width="50%" onClose={() => setIsModalOpenTag(false)}>
                            <div className="flex justify-center">
                                <span className="text-2xl font-bold"></span>
                            </div>
                            <ViewPostsFromTag name={selectedResultSearchBarTag} />
                        </ModalComponent>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Home;
