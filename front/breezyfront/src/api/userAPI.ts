import client from '../utils/client';

interface saveUserInfosResponse {
  message: string;
}

interface CheckFirstLoginResponse {
    isFirstLogin: boolean;
}

export const saveUserInfosApi = (formData: FormData, token: string | null) =>
    client.put<saveUserInfosResponse>(
        '/user/saveUserInfos',
        {
            pseudo: formData.pseudo,
            at: formData.at,
            bio: formData.bio,
            pp: formData.pp,
            adress: formData.adress,
            birthday: formData.birthday,
        },
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        },
    );

export const checkIfFirstLoginApi = (token : string | null) =>  client.get<CheckFirstLoginResponse>('/user/checkIfFirstLogin', 
  {
    headers: {
          Authorization: `Bearer ${token}`
    }
});