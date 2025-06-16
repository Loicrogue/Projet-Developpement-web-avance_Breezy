import { getProfilInfosApi } from "../api/profilApi";
import type { profilInfos } from "../api/profilApi";

export async function getProfilInfos() : Promise<profilInfos> {
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await getProfilInfosApi(token);
    const data: profilInfos = response.data;
    return data;
}
