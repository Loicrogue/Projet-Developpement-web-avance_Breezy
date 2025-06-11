import authController from "../controllers/authController"

const decodeTokenMiddleware = () => {
    return async (req: any, res: any, next: any) => {
        req.decodeToken = await authController.getDecodeUserByToken(req, res);
        next();
    }
}

export default decodeTokenMiddleware;

