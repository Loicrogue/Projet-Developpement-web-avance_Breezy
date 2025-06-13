import { getProfilInfosApi } from "../api/profilApi";
import type { getProfilInfosResponse } from "../api/profilApi";

export async function getProfilInfos() : Promise<getProfilInfosResponse> {
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    const response = await getProfilInfosApi(token);
    const data: getProfilInfosResponse = response.data;
    return data;
}
