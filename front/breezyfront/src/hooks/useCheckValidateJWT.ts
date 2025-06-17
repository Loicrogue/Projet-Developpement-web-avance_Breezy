import { useContext, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { isCorrectToken, refreshToken } from '../services/authService';
import { TokenContext } from '../context/tokenContext';

export const useCheckValidateJWT = () => {
  const navigate = useNavigate();
  const tokenContext = useContext(TokenContext);
  const token = tokenContext?.token;
  const setToken = tokenContext?.setToken;

  useEffect(() => {
    if (!tokenContext) {
      navigate("/register");
      return;
    }

    if (!token) {
      return;
    }

    const checkToken = async () => {
      const accessToken: string | undefined = token?.accessToken;
      const refreshTokenL: string | undefined = token?.refreshToken;

      if (!accessToken || !refreshTokenL) {
        navigate("/register");
        return;
      }

      try {
        await isCorrectToken(accessToken);
      } catch (error) {
        try {
          if (token && refreshTokenL && setToken) {
            const responseRefreshToken = await refreshToken(refreshTokenL);
            if (responseRefreshToken.status !== 200) throw new Error();
            setToken({
              accessToken: responseRefreshToken.data.accessToken,
              refreshToken: token.refreshToken,
            });
          }
        } catch {
          console.error("Token validation error:", error);
          navigate("/register");
        }
      }
    };

    checkToken();
  }, [navigate, token, setToken]);
};
