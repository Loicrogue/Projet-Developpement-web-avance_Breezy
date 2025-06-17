import { useContext } from "react";
import { getProfilInfosApi } from "../api/profilApi";
import type { getProfilInfosResponse } from "../api/profilApi";
import { TokenContext } from "../context/tokenContext";

export async function getProfilInfos() : Promise<getProfilInfosResponse | undefined> {
    const tokenContext = useContext(TokenContext);
    const token = tokenContext?.token;
    if(token){
        const response = await getProfilInfosApi(token.accessToken);
        const data: getProfilInfosResponse = response.data;
        return data;
    }
}
