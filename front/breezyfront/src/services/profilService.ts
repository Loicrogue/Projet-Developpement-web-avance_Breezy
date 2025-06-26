import { getListSubscribersApi, getProfilInfosApi, subscribeApi, saveProfilInfosApi, updateProfilApi, createConvApi } from "../api/profilApi";
import type { profilInfos } from "../types/ProfilType";
import type { LinkedUser } from "../types/LinkedUserType";
import type { UserType } from "../types/UserType";

export async function getProfilInfos(id=-1) : Promise<profilInfos> {
    const accessToken: string | null = localStorage.getItem('accessToken');
    const response = await getProfilInfosApi(accessToken, id);
    const data: profilInfos = response.data;
    return data;
}

export async function saveProfilInfos(formData: { [key: string]: string }): Promise<{profilInfos: profilInfos, status: number}> {
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await saveProfilInfosApi(token, formData);
    const data: profilInfos = response.data;
    return {profilInfos: data,status: response.status};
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

export async function createConv(targerUser : number) { 
    const response = await createConvApi(targerUser);
    return response.data;
}
