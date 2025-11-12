import { Op, or } from "sequelize";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import Admin from "../model/admin.js";


export default class adminController {
    
    static async regisAdmin (req, res){
        let {username, email, password} = req.body
        password = bcrypt.hashSync(password, 10)

        const regis = Admin.create({username, email, password})
        return res.json(regis)
    }

    static async loginAdmin (req, res) {
        const {username, password} = req.body

        const user = await Admin.findOne({where : {[Op.or] : [{username : username}, {email : username}]}})
        if(!user) return res.status(404).json("User Tidak ditemukan")

        const passMatch = await bcrypt.compare(password, user.password)
        if(!passMatch) return res.status(401).json("Password Salah")
        
        const JWT_SECRET = process.env.JWT_SECRET
        const token = jwt.sign({userId : user.id}, JWT_SECRET, {expiresIn : "10h"})

        res.cookie("token", token, {
            httpOnly : true,
            secure : false,
            sameSite : "lax",
            maxAge : 10 * 60 * 60 * 1000,
        })

        return res.status(200).json("Berhasil Login")

    }
}