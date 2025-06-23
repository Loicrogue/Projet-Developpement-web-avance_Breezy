import { getListSubscribersApi, getProfilInfosApi, subscribeApi, updateProfilApi } from "../api/profilApi";
import type { profilInfos } from "../types/ProfilType";
import type { getProfilInfosResponse } from "../api/profilApi";
import type { LinkedUser } from "../types/LinkedUserType";
import type { UserType } from "../types/UserType";


export async function getProfilInfos(id=-1) : Promise<getProfilInfosResponse | undefined> {

    const accessToken: string | null = localStorage.getItem('accessToken');
    if(!accessToken) return;

    const response = await getProfilInfosApi(accessToken, id);
    const data: getProfilInfosResponse = response.data;
    return data;
}

export async function updateProfil(formData: { [key: string]: string }): Promise<{profilInfos: profilInfos, status: number}> {
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await updateProfilApi(token, formData);
    const data: profilInfos = response.data;
    return {profilInfos: data,status: response.status};
}


export async function subscribe(connectedUser: UserType | undefined, creator: LinkedUser | undefined) {
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await subscribeApi(connectedUser, creator, token);
    return {status: response.status};
}

export async function getListSubscribers(id_authentication: number) {
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await getListSubscribersApi(id_authentication, token);
    return response.data;
}


