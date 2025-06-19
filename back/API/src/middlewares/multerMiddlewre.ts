import multer from 'multer';

const storage = multer.diskStorage({
    destination: function(req: any, file: Express.Multer.File, cb: any){
        cb(null, "public/images");
    },
    filename: function (req: any, file: Express.Multer.File, cb: any){
        const finalName = `${Date.now()}_${file.originalname}`;
        req.savedFilename = finalName;
        cb(null, finalName);
    }
});

export const upload = multer({ storage });
