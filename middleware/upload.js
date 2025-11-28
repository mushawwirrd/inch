import multer from "multer";
import path from "path";
import { nanoid } from "nanoid";

const uploadPath = path.join(process.cwd(), "uploads")

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadPath),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname)
        const name = path.basename(file.originalname, ext)
        const randomId = nanoid(10);

        cb(null, `${name}-${randomId}-sanjaya${ext}`)
    }
})

const upload = multer({ storage })

export default upload