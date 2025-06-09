import { registerApi, loginApi, isCorrectTokenApi, refreshTokenApi } from "../api/authAPI";


export async function register(mail: string, password: string) {
    const response = await registerApi(mail, password);
    return response;
}

export async function login(mail: string, password: string) {
    const response = await loginApi(mail, password);
    return response;
}

export async function isCorrectToken(token: string) {
    const response = await isCorrectTokenApi(token);
    return response;
}

export async function refreshToken(refreshToken: string) {
    const response = await refreshTokenApi(refreshToken);
    return response;
}