import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const saveUserInfos = async (req: any, res: any) => {
  try {
    const responseUser = await axios.put(
      `${process.env.LINK_USER_SERVICE}/user/saveUserInfos`,
      {
        ...req.body,
        fileName: req.savedFilename,
        id_authentication: req.decodeToken.id_authentication,
      },
    );
    const responseProfil = await axios.put(
      `${process.env.LINK_PROFIL_SERVICE}/profil/saveProfilInfos`,
      {
        ...req.body,
        fileName: req.savedFilename,
        id_authentication: req.decodeToken.id_authentication,
      },
    );
    if (responseUser.status === 200 && responseProfil.status === 200) {
      res
        .status(200)
        .json({ message: "User and profile created successfully" });
    }
  } catch (err: any) {
    res.status(500).json(err.response.data);
  }
};

const checkIfFirstLogin = async (req: any, res: any) => {
  try {
    const response = await axios.get(
      `${process.env.LINK_USER_SERVICE}/user/checkIfFirstLogin`,
      {
        params: { id_authentication: req.decodeToken.id_authentication },
      },
    );
    res.status(response.status).json(response.data);
  } catch (err: any) {
    res.status(500).json(err.response.data);
  }
};

const searchUsers = async (req: any, res: any) => {
  try {
    const response = await axios.get(
      `${process.env.LINK_USER_SERVICE}/user/searchUsers`,
      {
        params: { query: req.query.query },
      },
    );
    res.status(response.status).json(response.data.result);
  } catch (err: any) {
    res.status(500).json(err.response.data);
  }
};

const decodeToken = async (req: any, res: any) => {
  try {
    res.status(200).json(req.decodeToken);
  } catch (err: any) {
    res.status(500).json(err.response.data);
  }
};

export default { saveUserInfos, checkIfFirstLogin, searchUsers, decodeToken };
