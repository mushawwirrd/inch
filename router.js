import express from "express";
import jwt from "jsonwebtoken";


import authenticate from "./middleware/authenticate.js";
import upload from "./middleware/upload.js"
import adminController from "./controller/adminController.js"
import lapanganController from "./controller/lapanganController.js";
import pelangganController from "./controller/pelangganController.js";
import sewaController from "./controller/sewaController.js";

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

router.post("/lapangan/tambah", authenticate, upload.single("file"), lapanganController.tambahLapangan)
router.get("/lapangan/lihat", authenticate, lapanganController.lihatLapangan)
router.get("/lapangan/lihatsatu/:id", authenticate, lapanganController.lihatSatuLapangan)
router.put("/lapangan/edit/:id", authenticate, upload.single("file"), lapanganController.editLapangan)
router.delete("/lapangan/hapus/:id", authenticate, lapanganController.hapusLapangan)

//pelanggan
router.post("/pelanggan/regis", upload.single("file"), pelangganController.regis)
router.post("/pelanggan/login", pelangganController.login)

router.get("/sewa/listlapangan", sewaController.lihatLapangan)

router.post("/sewa", authenticate, sewaController.sewa)
router.get("/sewa/riwayat", authenticate, sewaController.riwayatSewa)
router.get("/sewa/satu/:id", authenticate, sewaController.satuSewa)
router.put("/sewa/ubah/:id", authenticate, sewaController.ubahSewa)
router.delete("/sewa/batal/:id", authenticate, sewaController.batalSewa)


export default router