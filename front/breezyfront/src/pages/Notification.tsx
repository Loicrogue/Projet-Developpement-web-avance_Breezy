import React, { useState } from "react";
import LogoComponent from "../components/logoComponent";
import { motion } from "framer-motion";
import MenuComponent from "../components/menuComponent";
import { usePostsLogic } from "../hooks/usePostsLogic";
import { useGetNotifs } from "../hooks/useGetNotifs";
import ModalComponent from "../components/ModalComponent";
import ViewAnotherUserProfil from "../components/modals/viewAnotherUserProfil";
import { useCheckValidateJWT } from "../hooks/useCheckValidateJWT";

const Notification = () => {
    useCheckValidateJWT();
    const { setIsModalOpen } = usePostsLogic({ userId: 0 });  
    const { notifs } = useGetNotifs();
    const [isModalOpen3, setIsModalOpen3] = useState(false);
    const [selectedResultSearchBar, setSelectedResultSearchBarUser] = useState<number>();

    const handleOpenProfilFromSub = async (e: React.MouseEvent<HTMLDivElement, MouseEvent>, id_authentication: number | undefined) => {
        e.preventDefault();
        setSelectedResultSearchBarUser(id_authentication);
        setIsModalOpen3(true);
    }

    console.log(notifs)

    return (
        <>        
            <div className="fixed inset-0 bg-background-breezy overflow-auto">
                <div className="absolute inset-0 bg-container-breezy shadow-xl rounded-xl m-5">
                    <LogoComponent />
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.3 }} className="absolute inset-0 p-5">
                        <div className="flex h-full">
                            <MenuComponent onParametersClick={() => setIsModalOpen(true)} />
                            <div className="ml-[10%] w-[30%] h-[88%] self-end rounded-xl shadow-xl bg-child-container-breezy overflow-hidden relative" id="listNotification">
                                {notifs && notifs
                                .map((notif) => (
                                    <div key={notif._id} className="flex text-breezy m-[1vw] flex-col justify-between p-2 rounded-xl " onClick={(e) => handleOpenProfilFromSub(e, notif.id_reference)}>
                                        {(notif.typeNotif == "subscribe") && <span>{ notif.nameNotif} s est abonné </span>}
                                        {(notif.typeNotif == "like") && <span>{ notif.nameNotif} a aimé votre post </span>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
            {isModalOpen3 && selectedResultSearchBar && (
                <ModalComponent isOpen={isModalOpen3} height="70%" width="50%" onClose={() => setIsModalOpen3(false)}>
                    <div className="flex justify-center">
                        <span className="text-2xl font-bold"></span>
                    </div>
                    <ViewAnotherUserProfil idUser={selectedResultSearchBar} />
                </ModalComponent>
            )} 
        </>
    );
};

export default Notification;
