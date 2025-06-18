import { getProfilInfosApi } from "../api/profilApi";
import type { getProfilInfosResponse } from "../api/profilApi";

export async function getProfilInfos() : Promise<getProfilInfosResponse | undefined> {

    const accessToken: string | null = localStorage.getItem('accessToken');
    if(!accessToken) return;

    const response = await getProfilInfosApi(accessToken);
    const data: getProfilInfosResponse = response.data;
    return data;
}
