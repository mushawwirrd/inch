
import Lapangan from "../model/lapangan.js"

export default class lapanganController {
    static async tambahLapangan(req, res) {
        const { lapangan, harga } = req.body
        const user_id = req.userId

        const { originalname, mimetype, filename } = req.file
        const filePath = `/uploads/${filename}`

        const tambah = await Lapangan.create({
            user_id,
            originalName: originalname,
            mimeType: mimetype,
            filePath,
            lapangan,
            harga
        })
    }

    static async lihatLapangan (req, res) {
        const user_id = req.userId
        
        const lihat = await Lapangan.findAll({where : {user_id}})
        return res.json(lihat)
    }

    static async lihatSatuLapangan (req, res) {
        const lapId = req.params.id 

        const lihatSatu = await Lapangan.findOne({where : {id : lapId}})
        return res.json(lihatSatu)
    }

    static async editLapangan (req,res) {
        const { lapangan, harga } = req.body
        const user_id = req.userId

        const { originalname, mimetype, filename } = req.file
        const filePath = `/uploads/${filename}`

        const edit = await Lapangan.update({
            user_id,
            originalName: originalname,
            mimeType: mimetype,
            filePath,
            lapangan,
            harga
        }, {where : {id : req.params.id}})
        return res.json(edit)
    }

    static async hapusLapangan (req, res) {
        const lapId = req.params.id

        const hapus = await Lapangan.destroy({where : { id : lapId}})
    }

}