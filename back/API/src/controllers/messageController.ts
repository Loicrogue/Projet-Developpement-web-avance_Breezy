import dotenv from "dotenv";
import axios from "axios";
import notificationController from "./notificationController";

dotenv.config();

const addMessage = async (req: any, res: any) => {
  try {
    const bodyToSend: any = {
      ...req.body,
      fileName: req.savedFilename,
      id_authentication: req.decodeToken.id_authentication,
    };

    const result = await axios.post(
      `${process.env.LINK_MESSAGE_SERVICE}/message/addMessage`,
      bodyToSend,
      {
        headers: {
          Authorization: req.headers.authorization,
          "Content-Type": "application/json",
        },
      },
    );

    const responseUser = await axios.get(
      `${process.env.LINK_PROFIL_SERVICE}/profil/getProfilInfos`,
      { params: { id_authentication: req.decodeToken.id_authentication } },
    );

    if (req.body.targetUserId != req.decodeToken.id_authentication) {
      notificationController.createNotification(
        req.body.targetUserId,
        "message",
        responseUser.data.pseudo,
        responseUser.data.pp,
        req.decodeToken.id_authentication,
      );
    }

    await axios.put(
      `${process.env.LINK_PROFIL_SERVICE}/profil/toggleView`,
      {
        convId: req.body.id_conversation,
        targetUserId: req.body.targetUserId,
        view: false,
      },
      {
        headers: {
          Authorization: req.headers.authorization,
          "Content-Type": "application/json",
        },
      },
    );

    res.status(200).json(result.data);
  } catch (err: any) {
    //console.log(err);
    console.error(
      "Erreur dans addMessage:",
      err?.response?.data || err.message || err,
    );
    return res.status(500).json({
      error:
        err?.response?.data?.error ||
        "Erreur serveur lors de la création de la conv",
    });
  }
};

const getMessages = async (req: any, res: any) => {
  try {
    const result = await axios.get(
      `${process.env.LINK_MESSAGE_SERVICE}/message/getMessages`,
      {
        params: {
          id_conv: req.query.id_conv,
          id_authentication: req.decodeToken.id_authentication,
        },
        headers: {
          Authorization: req.headers.authorization,
          "Content-Type": "application/json",
        },
      },
    );

    await axios.put(
      `${process.env.LINK_PROFIL_SERVICE}/profil/toggleView`,
      {
        convId: req.query.id_conv,
        targetUserId: req.decodeToken.id_authentication,
        view: true,
      },
      {
        headers: {
          Authorization: req.headers.authorization,
          "Content-Type": "application/json",
        },
      },
    );

    res.status(200).json(result.data);
  } catch (err: any) {
    console.error(
      "Erreur dans addMessage:",
      err?.response?.data || err.message || err,
    );
    return res.status(500).json({
      error:
        err?.response?.data?.error ||
        "Erreur serveur lors de la création de la conv",
    });
  }
};

export default { addMessage, getMessages };
