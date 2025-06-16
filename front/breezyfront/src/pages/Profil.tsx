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
import { motion } from 'framer-motion';

const Profil = () => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    const [responseProfilInfosRegister, setresponseProfilInfosRegister] = useState<profilInfos>();
    const [responsePostRegister, setResponsePostRegister] = useState<Post[]>([]);
    const [showBrouillon, setShowBrouillon] = useState(false); // toggle entre brouillon/publication
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalOpen2, setIsModalOpen2] = useState(false);

    const fetchData = async () => {
        try {
            const response = await getProfilInfos();
            setresponseProfilInfosRegister(response);

            const responsePost = await getPostByUserId();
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
                    <ModalComponent isOpen={isModalOpen2} height="60%" width="50%" onClose={() => setIsModalOpen2(false)}>
                        <div>
                            <UpdateProfilInfos actualProfilInfos={responseProfilInfosRegister} onClose={handleFormSubmit} />
                        </div>
                    </ModalComponent>
                )}
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.3 }} className="absolute inset-0 p-5">
                    <div className="flex h-full">
                        <div className="w-[12%] h-[88%] self-end rounded-xl shadow-xl bg-child-container-breezy overflow-hidden relative">
                            <div className="absolute bottom-0 left-0">
                                <ParametersComponent onClick={() => setIsModalOpen(true)} />
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col gap-4 px-4 min-h-0">
                            <div className="flex gap-4 flex-1">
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
                                    <div className="whitespace-pre-wrap break-words px-3 w-full">{responseProfilInfosRegister?.bio}</div>
                                </div>
                                <div className="flex-1 rounded-xl shadow-xl bg-child-container-breezy overflow-hidden">
                                    <button onClick={() => setShowBrouillon(false)}>Voir les publications</button>
                                    <button onClick={() => setShowBrouillon(true)}>Voir les brouillons</button>
                                </div>
                            </div>
                            <div className="flex-2 rounded-xl shadow-xl bg-child-container-breezy overflow-hidden">
                                <div id="listPost">
                                    {responsePostRegister
                                        .filter((post) => post.isPublished !== showBrouillon) // filtre en fonction de l'état
                                        .map((post) => (
                                            <div key={post._id} className="card">
                                                <span>{post.content}</span>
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
