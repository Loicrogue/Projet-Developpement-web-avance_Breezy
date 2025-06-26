import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ParametersComponent from './parametersComponent';
import { useNotifNbChecker } from '../hooks/useNotifNbChecker';

const MenuComponent = ({ onParametersClick }: { onParametersClick: () => void }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { nbNotif } = useNotifNbChecker();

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
                        <span key={path} className={`${baseClasses} ${isActive ? activeClasses : ''} text-center flex items-center gap-1`} onClick={() => navigate(path)}>
                            <span>{label}</span>
                            {path === '/notifications' && nbNotif && nbNotif > 0 && (
                                <span className="bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">{nbNotif}</span>
                            )}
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
