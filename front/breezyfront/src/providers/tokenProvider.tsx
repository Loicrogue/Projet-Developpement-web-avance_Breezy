import React, { useState, useEffect } from 'react';
import { TokenContext, type TokenType } from '../context/tokenContext';

export const TokenProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setTokenState] = useState<TokenType | null>(null);

  const setToken = (newToken: TokenType) => {
    setTokenState(newToken);
    localStorage.setItem("accessToken", newToken.accessToken);
    localStorage.setItem("refreshToken", newToken.refreshToken);
  };


  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    const refreshToken = localStorage.getItem("refreshToken");
    if (accessToken && refreshToken) {
      try {
        setTokenState({
            accessToken: accessToken,
            refreshToken: refreshToken,
        });
      } catch (e) {
        console.error("Erreur parsing token:", e);
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
      }
    }
  }, []);

  return (
    <TokenContext.Provider value={{ token, setToken }}>
      {children}
    </TokenContext.Provider>
  );
};
