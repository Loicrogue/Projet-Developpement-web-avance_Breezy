import client from '../utils/client';

interface TokenResponse {
  accessToken: string;
}

interface registerResponse {
  accessToken: string;
  refreshToken: string;
  id_authentication: number;
}

export const registerApi = (mail: string, password: string) => client.post<registerResponse>('/auth/register', {
    mail: mail,
    password: password
});

export const loginApi = (mail: string, password: string) => client.post<registerResponse>('/auth/login', {
    mail: mail,
    password: password
});

export const isCorrectTokenApi = (accessToken: string) => client.get(`/auth/isCorrectTokenChecker`, {
    headers: {
        Authorization: 'Bearer '+accessToken,
        'Content-Type': 'application/json',
    },
});

export const refreshTokenApi = (refreshToken: string) => client.post<TokenResponse>('/auth/token', {
    token: refreshToken
});
