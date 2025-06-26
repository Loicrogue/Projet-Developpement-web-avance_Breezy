import React from 'react';
import { useTranslation } from 'react-i18next';
import type { convType } from '../types/ProfilType';

const Conv: React.FC<convType> = ({ _id, lastMessage, seen, targetUser, onClick, ppTargetUser }) => {
    const { t } = useTranslation();

    return (
        <div id={_id} key={_id} onClick={onClick} className="flex px-4 py-3 hover:bg-green-breezy/20 transition-all cursor-pointer">
            {/* Avatar */}
            <img src={ppTargetUser ? import.meta.env.VITE_LINK_USER_SERVICE + ppTargetUser : ''} alt="Profile" className="w-14 h-14 rounded-full object-cover mr-4 border border-gray-300" />

            {/* Message content */}
            <div className="flex-1 border-b border-gray-200 pb-3">
                {/* Top row: Name + Seen status */}
                <div className="flex justify-between items-center mb-1">
                    <div className='flex flex-col'>
                        <span className="text-2xl text-breezy font-semibold truncate">{targetUser?.pseudo}</span>
                        <span className=" text-breezy font-semibold truncate">@{targetUser?.at}</span>
                    </div>
                    <span className={`text-sm ${seen ? 'text-gray-400' : 'text-green-breezy font-medium'}`}>{seen ? t('pages.messages.rightSideBar.seen') : t('pages.messages.rightSideBar.newMessage')}</span>
                </div>

                {/* Bottom row: Last message preview */}
                <div className="flex justify-between items-center text-sm text-gray-700">
                    <p className="truncate max-w-[80%]">{lastMessage}</p>
                </div>
            </div>
        </div>
    );
};

export default Conv;
