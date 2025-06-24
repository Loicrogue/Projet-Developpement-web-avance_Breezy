import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../hooks/useCheckIfFirstLogin';
import React, { useState, useEffect } from 'react';
import { createConv, getProfilInfos } from '../services/profilService.ts';
import type { convType } from '../types/ProfilType';
import LogoComponent from '../components/logoComponent';
import ModalComponent from '../components/ModalComponent';
import TraductionComponent from '../components/traductionComponent';
import { useTranslation } from 'react-i18next';
import ThemeComponent from '../components/themeComponent';
import { motion } from 'framer-motion';
import MenuComponent from '../components/menuComponent';
import SignOutComponent from '../components/signOutComponent.tsx';
import { SearchBar } from '../components/searchBar.tsx';
import Conv from '../components/convComponent.tsx';
import { addMessage, getMessages } from '../services/messageService.ts';
import type { messageType } from '../types/MessageType.ts';

const Messages = () => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    const { t } = useTranslation();
    const [convsRegister, setConvsRegister] = useState<convType[]>([]);
    const [searchbarIdRegister, setSearchbarIdRegister] = useState<string>();
    const [messageToSend, setMessageToSend] = useState<string>('');
    const [allMessages, setAllMessages] = useState<messageType>();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const accessToken: string | null = localStorage.getItem('accessToken');

    const handleSearchSelect = async (id: number) => {
        const profilInfos = await getProfilInfos();
        let alreadyAConv = false;
        profilInfos.conversations.forEach(conversation => {
            if(conversation.targetUser.id_authentication == id){
                alreadyAConv = true;
            }     
        });
        if(!alreadyAConv){
            const newConv = await createConv(id);
            setConvsRegister(prev => [...prev, newConv]);
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setMessageToSend(e.target.value);
    };

    const handleSubmit = async(e: React.FormEvent) => {
        e.preventDefault();
        if (searchbarIdRegister){
            const messages = await addMessage(searchbarIdRegister, messageToSend, null);
            console.log(messages);
            setAllMessages(messages);
            await fetchData();
        } 
        setMessageToSend("");
    }

    const fetchData = async () => {
        try {
            const profilInfos = await getProfilInfos();
            setConvsRegister(profilInfos.conversations)
            if (searchbarIdRegister){
                const messages = await getMessages(searchbarIdRegister);
                setAllMessages(messages);
                console.log(profilInfos, searchbarIdRegister);
            }
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
        }
    };

    const displayConv = (e: React.MouseEvent<HTMLElement>, convId :string) => {
        console.log(`conv ${convId} cliqué`);
        setSearchbarIdRegister(convId)
    }

    useEffect(() => {
        fetchData().catch(console.error);
    }, [searchbarIdRegister]);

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
                                { searchbarIdRegister && (
                                <>
                                    <form onSubmit={handleSubmit}>
                                        <input type="text" value={messageToSend} onChange={handleChange} />
                                        <button type="submit">Envoyer</button>
                                    </form>
                                    <div>
                                        { allMessages && allMessages.conv && (allMessages.conv.map((msg, index) => (
                                            <div key={index} className="p-2 border-b border-gray-200">
                                                {allMessages.id_currentUser === msg.id_user && (
                                                    <div className="text-xs text-green-600">C’est moi qui ai envoyé le message</div>
                                                )}
                                                <span className="text-sm text-gray-500">@{msg.id_user}</span>
                                                <p className="text-base text-black">{msg.content}</p>
                                            </div>
                                        )))}
                                    </div>
                                </>
                                )}
                            </div>
                        </div>
                        <div className="relative w-[25%] h-[90%] self-end rounded-xl shadow-xl bg-child-container-breezy overflow-hidden">
                            <SearchBar searchUsers={true} searchTags={false} onSelect={handleSearchSelect} />
                            <div id="listPost">
                                {convsRegister.map((conv) => (
                                        <Conv
                                            key={conv._id}
                                            _id={conv._id}
                                            id_conversation={conv.id_conversation}
                                            lastMessage={conv.lastMessage}
                                            seen={conv.seen}
                                            targetUser={conv.targetUser}
                                            onClick={(e: React.MouseEvent<HTMLElement>) => {
                                                displayConv(e, conv.id_conversation);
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

export default Messages;
