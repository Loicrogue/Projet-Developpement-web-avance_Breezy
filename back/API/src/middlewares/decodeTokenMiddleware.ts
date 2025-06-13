import authController from "../controllers/authController"

const decodeTokenMiddleware = () => {
    return async (req: any, res: any, next: any) => {
        try {
            req.decodeToken = await authController.getDecodeUserByToken(req, res);
            next();
        } catch (err: any) {
            // Catch error ici et pas dans getDecodeUserByToken sinon reponse est déjà envoyée
            res.status(401).json({ error: err.message });
        }
    }
}

export default decodeTokenMiddleware;

