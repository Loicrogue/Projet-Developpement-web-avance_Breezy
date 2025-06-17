import { useLocation, useNavigate } from 'react-router-dom';

const MenuComponent = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = [
        { label: "Page d'accueil", path: '/' },
        { label: 'Profil', path: '/profil' },
        { label: 'Notifications', path: '/notifications' },
        { label: 'Messages', path: '/messages' },
    ];

    return (
        <div className="flex flex-col items-center gap-4 mt-3 text-xl">
            {menuItems.map(({ label, path }) => {
                const isActive = location.pathname === path;
                const baseClasses = 'cursor-pointer px-5 py-1 hover:bg-green-breezy hover:rounded-3xl hover:text-white hover:font-bold';
                const activeClasses = 'bg-green-breezy rounded-3xl text-white font-bold';

                return (
                    <span key={path} className={`${baseClasses} ${isActive ? activeClasses : ''} text-center`} onClick={() => navigate(path)}>
                        {label}
                    </span>
                );
            })}
        </div>
    );
};

export default MenuComponent;
