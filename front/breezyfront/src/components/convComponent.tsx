import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { EllipsisHorizontalIcon, HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import type { convType } from '../types/ProfilType';

const Conv: React.FC<convType> = ({ _id, lastMessage, seen, targetUser, onClick }) => {
    const [selectedConv, setSelectedConv] = useState<number>();

    useEffect(() => {
        const processContent = async () => {
        
        };
    });

    const { t } = useTranslation();
    return (
        <div id={_id} key={_id} className="flex text-breezy m-[1vw] flex-col justify-between p-2 rounded-xl " onClick={onClick}>
            <div className="flex items-start gap-4 cursor-pointer rounded-xl">
                <img src={targetUser && targetUser.pathProfilPicture ? import.meta.env.VITE_LINK_USER_SERVICE + targetUser.pathProfilPicture : ''} alt="Profile" className="bg-green-breezy w-16 h-16 min-w-16 min-h-16 rounded-full object-cover" />
                <div className='flex flex-col'>
                    <span className='text-xl'>{targetUser.pseudo}</span>
                    <div className="flex flex-col w-full max-w-4xl relative">
                        <div className="flex gap-2 items-center">
                            <span className="text-xl font-semibold">{lastMessage}</span>
                            <span className="text-sm text-gray-500">{seen}</span>
                        </div>
                        <div className="flex items-center mt-1">
                            <span className="text-sm text-gray-500">@{targetUser.at}</span>
                        </div>
                    </div>
                </div>
            </div>
            <span className="border-gray-300 border-1 mt-5" />
        </div>
    );
};

export default Conv;
