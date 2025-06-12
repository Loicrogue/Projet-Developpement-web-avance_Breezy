import { getProfilInfosApi } from "../api/profilApi";

export async function getProfilInfos(){
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await getProfilInfosApi(token);
    return response;
}
