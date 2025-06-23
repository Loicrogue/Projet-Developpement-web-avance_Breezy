import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../hooks/useCheckIfFirstLogin';
import React, { useState, useEffect } from 'react';
import { createConv, getProfilInfos } from '../services/profilService.ts';
import type { profilInfos, convType } from '../types/ProfilType';
import type { PostType } from '../types/PostType';
import LogoComponent from '../components/logoComponent';
import ModalComponent from '../components/ModalComponent';
import TraductionComponent from '../components/traductionComponent';
import { useTranslation } from 'react-i18next';
import ThemeComponent from '../components/themeComponent';
import { easeIn, motion } from 'framer-motion';
import MenuComponent from '../components/menuComponent';
import Post from '../components/postComponent';
import { useGetAllPost } from '../hooks/useGetAllPost.ts';
import { createPost, findPostById } from '../services/postService.ts';
import type { FormDataPost } from '../types/FormDataPost.ts';
import SignOutComponent from '../components/signOutComponent.tsx';
import { SearchBar } from '../components/searchBar.tsx';
import type { ConvType } from '../types/MessageType.ts';
import Conv from '../components/convComponent.tsx';

const Profil = () => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    const { t } = useTranslation();
    const [convsRegister, setConvsRegister] = useState<convType[]>([]);
    const [searchbarIdRegister, setSearchbarIdRegister] = useState<number>();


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

    const handleSearchSelect = async (id: number) => {
        console.log("id",id);
        const profilInfos = await getProfilInfos();
        let alreadyAConv = false;
        profilInfos.conversations.forEach(conversation => {
            if(conversation.targetUser.id_user == id){
                console.log("open already created conversation");
                alreadyAConv = true;
            }     
        });
        if(!alreadyAConv){
            const newConv = await createConv(id);
            console.log(newConv);
            setConvsRegister(prev => [...prev, newConv]);
            console.log("nouvelle vonc", newConv);
        }
    }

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
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            console.log(error);
            if (error.response) alert(error.response.data.error);
        }
        setFormDataResponse({content:'', image: null});
    };

    const fetchData = async () => {
        try {
            const profilInfos = await getProfilInfos();
            setConvsRegister(profilInfos.conversations);
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
        }
    };

    const displayConv = (e: React.MouseEvent<HTMLElement>, convId :string) => {
        console.log(`conv ${convId} cliqué`);
    }

    const handleFormSubmit = () => {
        setIsModalOpen2(false); // Fermer le modal
        fetchData().catch((error) => {
            console.error(error);
        });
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
                    <SignOutComponent />
                </ModalComponent>
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.3 }} className="absolute inset-0 p-5">
                    <div className="flex h-full">
                        <MenuComponent onParametersClick={() => setIsModalOpen(true)} />
                        <div className="flex-1 flex flex-col gap-4 px-4 min-h-0 min-w-0">
                            
                            <div className="scrollbar-child-container-breezy flex-2 rounded-xl shadow-xl bg-child-container-breezy overflow-y-auto">
                                
                            </div>
                        </div>
                        <div className="relative w-[25%] h-[90%] self-end rounded-xl shadow-xl bg-child-container-breezy overflow-hidden">
                            <SearchBar searchUsers={true} searchTags={false} onSelect={handleSearchSelect} />
                            <div id="listPost">
                                {convsRegister.map((conv) => (
                                        <Conv
                                            key={conv._id}
                                            _id={conv._id}
                                            lastMessage={conv.lastMessage}
                                            seen={conv.seen}
                                            targetUser={conv.targetUser}
                                            onClick={(e: React.MouseEvent<HTMLElement>) => {
                                                displayConv(e, conv._id);
                                            }}
                                        />
                                    ))}
                                </div>
                        </div>
                    </div>
                    <ModalComponent isOpen={isModalOpen} height="50%" width="50%" onClose={() => setIsModalOpen(false)}>
                        <TraductionComponent />
                        <ThemeComponent />
                    </ModalComponent>
                </motion.div>
            </div>
        </div>
    );
};

export default Profil;
