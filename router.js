import express from "express";
import jwt from "jsonwebtoken";

import authenticate from "./middleware/authenticate.js";
import upload from "./middleware/upload.js"
import adminController from "./controller/adminController.js"
import dokterController from "./controller/dokterController.js";

const router = express.Router()

router.post("/admin/regis", adminController.regisAdmin)
router.post("/admin/login", adminController.loginAdmin)
router.get("/auth/check", (req, res) => {
    const token = req.cookies.token
    if (!token) return res.status(401).json("Token Tidak Valid")

    try {
        const JWT_SECRET = process.env.JWT_SECRET
        jwt.verify(token, JWT_SECRET)
        return res.status(200).json("Berhasil")

    } catch (error) {
        console.log(error)
        return res.status(401).json("Gagal")
    }
})

router.post("/logout", (req, res) => {

    res.clearCookie("token")
    return res.status(200).json("Berhasil Log Out")
})
router.get("/dokter/lihat-public", dokterController.lihatDokterPublic)

router.post("/dokter/tambah", authenticate, upload.single("file"), dokterController.tambahDokter)
router.get("/dokter/lihat", authenticate, dokterController.lihatDokter)
router.get("/dokter/lihatsatu/:id", authenticate, dokterController.lihatSatuDokter)
router.put("/dokter/edit/:id", authenticate, upload.single("file"), dokterController.editDokter)
router.delete("/dokter/hapus/:id", authenticate, dokterController.hapusDokter)

export default router