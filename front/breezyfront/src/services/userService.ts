import {saveUserInfosApi, checkIfFirstLoginApi, searchUsersApi} from "../api/userAPI";

export async function saveUserInfos(formData : {[key: string]: string }){
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await saveUserInfosApi(formData, token);
    return response;
}

export async function checkIfFirstLogin(){
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await checkIfFirstLoginApi(token);
    return response;
}

export async function searchUsers(query: string) {
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await searchUsersApi(query, token);
    return response.data;
}