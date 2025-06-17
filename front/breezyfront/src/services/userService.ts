import {saveUserInfosApi, checkIfFirstLoginApi} from "../api/userAPI";

export async function saveUserInfos(formData : {[key: string]: string }, accessToken: string){
    const response = await saveUserInfosApi(formData, accessToken);
    return response;
}

export async function checkIfFirstLogin(accessToken: string){
    const response = await checkIfFirstLoginApi(accessToken);
    return response;

}