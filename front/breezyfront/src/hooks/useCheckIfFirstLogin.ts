import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkIfFirstLogin } from '../services/userService';

export const useCheckIfFirstLogin = () => {
    const navigate = useNavigate();

    useEffect(() => {
        let isMounted = true;
        const checkLogin = async () => {
            try {
                const responseFirstLogin = await checkIfFirstLogin();
                if (!isMounted) return; // Ignore if component is unmounted
                const isFirstLogin = responseFirstLogin.data.isFirstLogin;
                if (isFirstLogin) {
                    navigate('/profil-register');
                }
            } catch (error) {
                console.log('eror checkIfFirstLogin', error);
            }
        };
        checkLogin();
        return () => {
            isMounted = false;
        };
    }, [navigate]);
};
