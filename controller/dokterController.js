import Dokter from "../model/dokter.js"

export default class dokterController {
    static async tambahDokter(req, res) {
        const { nama, specialis, jam, tanggal } = req.body
        const user_id = req.userId

        const { originalname, mimetype, filename } = req.file
        const filePath = `/uploads/${filename}`

        const tambah = await Dokter.create({
            user_id,
            originalName: originalname,
            mimeType: mimetype,
            filePath,
            nama,
            specialis,
            jam,
            tanggal
        })

        return res.json(tambah)
    }

    static async lihatDokterPublic(req, res) {
        

        const lihatPublic = await Dokter.findAll()
        return res.json(lihatPublic)
    }

    static async lihatDokter(req, res) {
        const user_id = req.userId

        const lihat = await Dokter.findAll({ where: { user_id } })
        return res.json(lihat)
    }

    static async lihatSatuDokter(req, res) {
        const dktrId = req.params.id

        const lihatSatu = await Dokter.findOne({ where: { id: dktrId } })
        return res.json(lihatSatu)
    }

    static async editDokter(req, res) {
        const { nama, specialis, jam, tanggal } = req.body
        const user_id = req.userId

        const { originalname, mimetype, filename } = req.file
        const filePath = `/uploads/${filename}`

        const edit = await Dokter.update({
            user_id,
            originalName: originalname,
            mimeType: mimetype,
            filePath,
            nama,
            specialis,
            jam,
            tanggal
        }, { where: { id: req.params.id } })
        return res.json(edit)
    }

    static async hapusDokter(req, res) {
        const dktrId = req.params.id

        const hapus = await Dokter.destroy({ where: { id: dktrId } })
    }

}