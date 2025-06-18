import { createContext } from "react";

export type TokenType = {
  accessToken: string;
  refreshToken: string;
};

type TokenContextType = {
  token: TokenType | null;
  setToken: (token: TokenType) => void;
  isTokenLoaded: boolean;
};

export const TokenContext = createContext<TokenContextType | undefined>(undefined);