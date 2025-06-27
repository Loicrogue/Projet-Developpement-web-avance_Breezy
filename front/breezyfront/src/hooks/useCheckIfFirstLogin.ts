import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkIfFirstLogin } from '../services/userService';

export const useCheckIfFirstLogin = () => {
    const navigate = useNavigate();
    useEffect(() => {
        let isMounted = true;
        const checkLogin = async () => {
        try {
            const accessToken: string | null = localStorage.getItem('accessToken');
            if(!accessToken) return;
            const responseFirstLogin = await checkIfFirstLogin();
            if (!isMounted) return;
            if(!responseFirstLogin) return;
            const isFirstLogin = responseFirstLogin.data.isFirstLogin;
            if (isFirstLogin) {
                navigate('/profil-register');
            } 
        } catch (error) {
            console.log("error checkIfFirstLogin", error);
            //navigate('/login');
        }
        };
        checkLogin();
        return () => {
            isMounted = false;
        };
    }, [navigate]);
};
