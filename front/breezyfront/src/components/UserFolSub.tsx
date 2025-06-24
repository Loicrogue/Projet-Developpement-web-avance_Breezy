import React from 'react';
import type { UserType } from '../types/UserType';

type ModalProps = {
    id_authentication: number;
    pathProfilPicture: string;
    pseudo: string;
    at: string;
    handleOpenProfilFromSub: (e: React.MouseEvent<HTMLDivElement, MouseEvent>, id_authentication : number) => void;
};

function UserFolSub({id_authentication, pathProfilPicture, pseudo, at, handleOpenProfilFromSub}: ModalProps) {

    return (
        <div className="mb-5 cursor-pointer w-full" onClick={(e) => handleOpenProfilFromSub(e, id_authentication)}>
            <div className="flex text-breezy">
                <img src={pathProfilPicture ? import.meta.env.VITE_LINK_USER_SERVICE + pathProfilPicture : ''} alt="Profile" className="bg-green-breezy w-25 h-25 rounded-full object-cover" />
                <div className="flex flex-col ms-5 mt-5">
                    <span className="text-3xl ">{pseudo}</span>
                    <span>@{at}</span>
                </div>
            </div>
        </div>
    );
};

export default UserFolSub;
