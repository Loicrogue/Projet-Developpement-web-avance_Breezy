import axios from "axios";

const createNotification = async (id_authentication: any, typeNotif: string, nameNotif: string, pathProfilPicture: string, id_reference: number) => {
    try {
        const bodyToSend: any = {
            id_authentication: id_authentication,
            typeNotif: typeNotif,
            nameNotif: nameNotif,
            pathProfilPicture: pathProfilPicture,
            id_reference: id_reference
        };
    
        const res = await axios.post(
            `${process.env.LINK_NOTIFICATION_SERVICE}/notification/createNotification`,
            bodyToSend
        );

        console.log(res);
    } catch (err: any) {
        console.log(err.response.data);
    }
};

const getNumberNotification = async (req: any, res: any) => {
    try {
        const responseNotification = await axios.get(`${process.env.LINK_NOTIFICATION_SERVICE}/notification/getNumberNotification`, { params: { id_authentication: req.decodeToken.id_authentication }});
        res.status(200).json(responseNotification.data);
    } catch (err: any) {
        res.status(500).json(err.response.data);
    }
};

const getNotificationByIdUser = async (req: any, res: any) => {
    try {
        const responseNotification = await axios.get(`${process.env.LINK_NOTIFICATION_SERVICE}/notification/getNotificationByIdUser`, { params: { id_authentication: req.decodeToken.id_authentication }});
        res.status(200).json(responseNotification.data.notifications);
    } catch (err: any) {
        res.status(500).json(err.response.data);
    }
};

export default {
    createNotification,
    getNumberNotification,
    getNotificationByIdUser
};