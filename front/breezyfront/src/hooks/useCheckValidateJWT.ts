import { useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { isCorrectToken, refreshToken } from '../services/authService';

export const useCheckValidateJWT = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const checkToken = async () => {
        const accessToken: string|null = localStorage.getItem("accessToken");
        const refreshTokenL: string|null = localStorage.getItem("refreshToken");

        if (!accessToken || !refreshToken) {
            navigate("/register");
            return;
        }

        try {
            await isCorrectToken(accessToken);
        } catch (error) {
            try{
                if (refreshTokenL) {
                    const responseRefreshToken = await refreshToken(refreshTokenL)
                    if(responseRefreshToken.status !== 200) throw new Error;
                    localStorage.setItem("accessToken", responseRefreshToken.data.accessToken)
                }
            }catch{
                console.error("Token validation error:", error);
                navigate("/register");
            }
        }
        };

        checkToken();
    }, [navigate]);
};
