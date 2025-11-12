import bcrypt from "bcrypt";
import { Op } from "sequelize";
import jwt from "jsonwebtoken";

import Pelanggan from "../model/pelanggan.js"

export default class pelangganController {
    static async regis(req, res) {
        let { email, username, password } = req.body
        password = bcrypt.hashSync(password, 10)

        const { originalname, mimetype, filename } = req.file
        const filePath = `/uploads/${filename}`

        const register = await Pelanggan.create({
            name: originalname,
            mimeType: mimetype,
            filePath,
            email,
            username,
            password
        })

        return res.json(register)
    }

    static async login(req, res) {
        const { username, password } = req.body

        const user = await Pelanggan.findOne({ where: { [Op.or]: [{ username: username }, { email: username }] } })
        if (!user) return res.status(404).json({ message: "User Tidak Ditemukan" })

        const passMatch = await bcrypt.compare(password, user.password)
        if (!passMatch) return res.status(401).json({ message: "Password Salah" })

        const JWT_SECRET = process.env.JWT_SECRET
        const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "10h" })

        res.cookie("token", token, {
            httpOnly : true,
            secure : false,
            sameSite : "lax",
            maxAge : 10 * 60 * 60 * 1000,
        })
    
        return res.status(200).json({message : "Berhasil Login"})
    }
}