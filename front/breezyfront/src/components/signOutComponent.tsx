import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const SignOutComponent = () => {
    const { t } = useTranslation();
    const [clicked, setClicked] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (clicked) {
            setClicked(false);
            const confirmSignOut = window.confirm(t('pages.settings.logOutMessage'));
            if (confirmSignOut) {
                localStorage.removeItem('refreshToken');
                localStorage.removeItem('accessToken');
                navigate('/login');
            }
        }
    }, [clicked]);

    return (
        <div className="flex justify-center">
            <button
                className="text-2xl bg-green-breezy text-white border-2 border-green-breezy rounded-xl hover:text-red-100 hover:bg-red-400 hover:border-red-400 cursor-pointer p-2 font-bold transition duration-300"
                onClick={() => setClicked(true)}
            >
                {t('pages.settings.logOut')}
            </button>
        </div>
    );
};

export default SignOutComponent;
