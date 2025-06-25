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
    const [searchbarIdRegister, setSearchbarIdRegister] = useState<{convId: string, targetUserId: number}>();
    const [messageToSend, setMessageToSend] = useState<string>('');
    const [allMessages, setAllMessages] = useState<messageType>({conv: [], id_currentUser:""});
    const [notifiedConvs, setNotifiedConvs] = useState<Set<string>>(new Set());
    const [loading, setLoading] = useState(false);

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

    const handleSubmit = async(e: React.FormEvent) => {
        e.preventDefault();
        if (searchbarIdRegister){
            const newMessage = await addMessage(searchbarIdRegister.convId, messageToSend, null, searchbarIdRegister.targetUserId);
            setAllMessages((prev) => ({...prev,conv: [...prev.conv, newMessage],}));
        }
        setMessageToSend("");
    }

    const checkConvsForNotifications = async () => {
        setLoading(true);
        try {
            const result = new Set<string>();

            for (const conv of convsRegister) {
                if (!conv.seen) {
                    const allMessages = await getMessages(conv.id_conversation);

                    if (!allMessages || !allMessages.conv || allMessages.conv.length === 0) continue;

                    const lastMessage = allMessages.conv[allMessages.conv.length - 1];
                    const currentUserId = allMessages.id_currentUser;

                    if (lastMessage.id_user !== currentUserId) {
                    result.add(conv.id_conversation);
                    }
                }
            }
            setNotifiedConvs(result);
        } catch (error) {
            console.error("Erreur lors de la vérification des notifications :", error);
        } finally {
            setLoading(false);
        }
    };

    const displayMessages = async () => {
        if (searchbarIdRegister){
            const messages = await getMessages(searchbarIdRegister.convId);
            setAllMessages(messages);
        }
    }

    const fetchData = async () => {
        try {
            const profilInfos = await getProfilInfos();
            console.log("component", profilInfos.conversations[0].seen);
            setConvsRegister(profilInfos.conversations);
            await checkConvsForNotifications();
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
        }
    };

    useEffect(() => {
        fetchData().catch(console.error);
    },[]);

    useEffect(() => {
        displayMessages().catch(console.error);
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
                                        <input type="text" value={messageToSend} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMessageToSend(e.target.value)} />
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
                                {loading && <p>Chargement des conversations...</p>}

                                {!loading &&
                                    convsRegister.map((conv) => (
                                    <Conv
                                        key={conv._id}
                                        _id={conv._id}
                                        id_conversation={conv.id_conversation}
                                        lastMessage={conv.lastMessage}
                                        seen={conv.seen}
                                        targetUser={conv.targetUser}
                                        onClick={() => {
                                            setSearchbarIdRegister({convId: conv.id_conversation, targetUserId: conv.targetUser.id_authentication})
                                            setConvsRegister((prev) =>prev.map((c) =>c.id_conversation === conv.id_conversation ? { ...c, seen: true }: c));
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
