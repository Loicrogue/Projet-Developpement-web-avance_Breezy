import React, { useState, useEffect } from 'react';
import { TokenContext, type TokenType } from '../context/tokenContext';

export const TokenProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setTokenState] = useState<TokenType | null>(null);
  const [isTokenLoaded, setIsTokenLoaded] = useState(false);

  const setToken = (newToken: TokenType) => {
    setTokenState(newToken);
    localStorage.setItem("accessToken", newToken.accessToken);
    localStorage.setItem("refreshToken", newToken.refreshToken);
  };

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    const refreshToken = localStorage.getItem("refreshToken");

    if (accessToken && refreshToken) {
      setTokenState({ accessToken, refreshToken });
    }

    setIsTokenLoaded(true); // <-- Clé ici !
  }, []);

  return (
    <TokenContext.Provider value={{ token, setToken, isTokenLoaded }}>
      {children}
    </TokenContext.Provider>
  );
};
