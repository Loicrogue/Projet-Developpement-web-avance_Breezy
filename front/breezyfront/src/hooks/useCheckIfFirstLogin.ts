import { useContext, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { checkIfFirstLogin } from '../services/userService';
import { TokenContext } from '../context/tokenContext';

export const useCheckIfFirstLogin = () => {

    const navigate = useNavigate();
    const tokenContext = useContext(TokenContext);
    const token = tokenContext?.token;
    useEffect(() => {
        let isMounted = true;
        const checkLogin = async () => {
        try {
            if(token){
            const responseFirstLogin = await checkIfFirstLogin(token.accessToken);
                if (!isMounted) return; // Ignore if component is unmounted
                if(!responseFirstLogin) return;
                const isFirstLogin = responseFirstLogin.data.isFirstLogin;
                if (isFirstLogin) {
                    navigate('/userForm');
                } 
            }
            
        } catch (error) {
            console.log("error checkIfFirstLogin", error);
        }
        };
        checkLogin();
        return () => {
            isMounted = false;
        };
    }, [navigate, token]);
};
