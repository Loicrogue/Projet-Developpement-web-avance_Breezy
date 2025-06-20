import {saveUserInfosApi, checkIfFirstLoginApi, searchUsersApi} from "../api/userAPI";
import type { FormDataInfoUserPost } from "../types/FormDataPost";

export async function saveUserInfos(formDataPost : FormDataInfoUserPost, accessToken: string){
    const response = await saveUserInfosApi(formDataPost, accessToken);
    return response;
}

export async function checkIfFirstLogin(){
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await checkIfFirstLoginApi(token);
    return response;
}

export async function searchUsers(query: string) {
    console.log("query:", query);
    const token = localStorage.getItem('accessToken');
    const response = await searchUsersApi(query, token);
    console.log("response", response.data);
    return response.data;
}