import { saveUserInfosApi, checkIfFirstLoginApi, searchUsersApi, decodeTokenApi } from '../api/userAPI';
import type { FormDataInfoUserPost } from '../types/FormDataPost';

export async function saveUserInfos(formDataPost: FormDataInfoUserPost, accessToken: string) {
    const response = await saveUserInfosApi(formDataPost, accessToken);
    return response;
}

export async function checkIfFirstLogin() {
    const token = localStorage.getItem('accessToken'); // Récupère le token stocké après le login
    const response = await checkIfFirstLoginApi(token);
    return response;
}

export async function searchUsers(query: string) {
    const token = localStorage.getItem('accessToken');
    const response = await searchUsersApi(query, token);
    return response.data;
}

export async function decodeToken() {
    const token = localStorage.getItem('accessToken');
    const response = await decodeTokenApi(token);
    return response.data;
}
