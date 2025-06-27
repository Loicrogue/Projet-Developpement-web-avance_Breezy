import React, { useState } from 'react';
import LogoComponent from '../components/logoComponent';
import { motion } from 'framer-motion';
import MenuComponent from '../components/menuComponent';
import { usePostsLogic } from '../hooks/usePostsLogic';
import { useGetNotifs } from '../hooks/useGetNotifs';
import ModalComponent from '../components/ModalComponent';
import ViewAnotherUserProfil from '../components/modals/viewAnotherUserProfil';
import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT';
import TraductionComponent from '../components/traductionComponent';
import ThemeComponent from '../components/themeComponent';
import SignOutComponent from '../components/signOutComponent';
import { useTranslation } from 'react-i18next';

const Notification = () => {
    useCheckValidateJWT();
    const {t} = useTranslation();
    const { isModalOpen, setIsModalOpen, closeDetailsModal } = usePostsLogic({ userId: 0 });
    const { notifs } = useGetNotifs();
    const [isModalOpen3, setIsModalOpen3] = useState(false);
    const [selectedResultSearchBar, setSelectedResultSearchBarUser] = useState<number>();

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
                        <div className="flex-1 flex flex-col gap-4 px-4 min-h-0 min-w-0">
                            <div className=" scrollbar-child-container-breezy flex-2 rounded-xl shadow-xl bg-child-container-breezy overflow-y-auto">
                                {notifs &&
                                    notifs.map((notif) => (
                                        <div
                                            key={notif._id}
                                            className="cursor-pointer p-4 m-3 bg-child-child-container-breezy rounded-xl shadow hover:bg-green-breezy/10 transition duration-300"
                                            onClick={(e) => handleOpenProfilFromSub(e, notif.id_reference)}
                                        >
                                            <div className="text-breezy text-md font-medium">
                                                {notif.typeNotif === 'subscribe' && (
                                                    <span>
                                                        <span className="font-bold text-xl">{notif.nameNotif}</span> {t('pages.notifications.middleBar.follow')}
                                                    </span>
                                                )}
                                                {notif.typeNotif === 'like' && (
                                                    <span>
                                                        <span className="font-bold text-xl">{notif.nameNotif}</span> {t('pages.notifications.middleBar.like')}
                                                    </span>
                                                )}
                                                {notif.typeNotif == 'message' && (
                                                    <span>
                                                        <span className="font-bold text-xl">{notif.nameNotif}</span> {t('pages.notifications.middleBar.message')}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    </div>
                    {isModalOpen3 && selectedResultSearchBar && (
                        <ModalComponent
                            isOpen={isModalOpen3}
                            height="90%"
                            width="50%"
                            onClose={() => {
                                closeDetailsModal();
                                setIsModalOpen3(false);
                            }}
                        >
                            <div className="flex justify-center">
                                <span className="text-2xl font-bold"></span>
                            </div>
                            <ViewAnotherUserProfil idUser={selectedResultSearchBar} />
                        </ModalComponent>
                    )}
                </motion.div>
                <ModalComponent isOpen={isModalOpen} height="auto" width="50%" onClose={() => setIsModalOpen(false)}>
                    <TraductionComponent />
                    <ThemeComponent />
                    <SignOutComponent />
                </ModalComponent>
            </div>
        </div>
    );
};

export default Notification;
