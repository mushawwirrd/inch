import jwt from "jsonwebtoken";

export default function authenticate (req, res, next) {
    const token = req.cookies?.token;
    if(!token) return res.status(401).json("Token Tidak Valid")

    try{
        const JWT_SECRET = process.env.JWT_SECRET
        const decode = jwt.verify(token, JWT_SECRET)
        req.userId = decode.userId
        next()
        
    }catch (err){
        console.error(err)
        return res.status(401).json("Gagal")
    }
}