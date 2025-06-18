import authController from "../controllers/authController";

const isCorrectTokenMiddleWare = (() => {
    return async (req: any, res: any, next: any) => {
        try {
            const result = await authController.isCorrectToken(req, res);
            if (result === true) {
                next();
            } else {
                res.status(401).json({ error: "Invalid token" });
            }
        } catch (err: any) {
            res.status(401).json({ error: err.message });
        }
    }
});

export default isCorrectTokenMiddleWare;