import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ParametersComponent from './parametersComponent';
import React from 'react';

const MenuComponent = ({ onParametersClick }: { onParametersClick: () => void }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const menuItems = [
        { label: t('pages.home.leftSideBar.home'), path: '/' },
        { label: t('pages.home.leftSideBar.profile'), path: '/profil' },
        { label: t('pages.home.leftSideBar.notifications'), path: '/notifications' },
        { label: t('pages.home.leftSideBar.messages'), path: '/messages' },
    ];

    return (
        <div className="w-[12%] h-[88%] self-end rounded-xl shadow-xl bg-child-container-breezy overflow-hidden relative">
            <div className="flex flex-col items-center gap-4 mt-3 text-xl">
                {menuItems.map(({ label, path }) => {
                    const isActive = location.pathname === path;
                    const baseClasses = 'cursor-pointer px-5 py-1 hover:bg-green-breezy hover:rounded-3xl text-breezy hover:text-white hover:font-bold';
                    const activeClasses = 'bg-green-breezy rounded-3xl text-white font-bold';

                    return (
                        <span key={path} className={`${baseClasses} ${isActive ? activeClasses : ''} text-center`} onClick={() => navigate(path)}>
                            {label}
                        </span>
                    );
                })}
            </div>

            <div className="absolute bottom-0 left-0">
                <ParametersComponent onClick={onParametersClick} />
            </div>
        </div>
    );
};

export default MenuComponent;
