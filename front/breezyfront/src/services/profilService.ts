import { getProfilInfosApi } from "../api/profilApi";
import { updateProfilApi } from "../api/profilApi";
import type { profilInfos } from "../types/ProfilType";

export async function getProfilInfos() : Promise<profilInfos> {
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await getProfilInfosApi(token);
    const data: profilInfos = response.data;
    return data;
}

export async function updateProfil(formData: { [key: string]: string }): Promise<{profilInfos: profilInfos, status: number}> {
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await updateProfilApi(token, formData);
    console.log("...................profilservicebacj.......................");
    const data: profilInfos = response.data;
    return {profilInfos: data,status: response.status};
}
