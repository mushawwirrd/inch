import Lapangan from "../model/lapangan.js"
import Sewa from "../model/sewa.js"

export default class sewaController {
    static async sewa(req, res) {
        const { lapangan, durasi } = req.body
        const user_id = req.userId

        // const lap = await Lapangan.findAll({ where: { id: req.params.id } })
        // const total = durasi * lap.harga
        const total = durasi * 115000

        const sewaLap = await Sewa.create({ user_id, lapangan, durasi, total })
        return res.json(sewaLap)
    }

    static async riwayatSewa(req, res) {


        const riwayat = await Sewa.findAll()
        return res.json(riwayat)
    }

    static async lihatLapangan(req, res) {

        const lihatLap = await Lapangan.findAll()

        return res.json(lihatLap)
    }
    static async lihatSatuLapangan(req, res) {

        const lihatSatu = await Lapangan.findOne({ where: { id: req.params.id } })

        return res.json(lihatSatu)
    }

    static async satuSewa(req, res) {
        const sewa_id = req.params.id

        const satu = await Sewa.findOne({ where: { id: sewa_id } })
        return res.json(satu)
    }

    static async ubahSewa(req, res) {
        const { lapangan, durasi } = req.body
        const user_id = req.userId
        const sewa_id = req.params.id
        const total = durasi * 115000
        // const lap = await Lapangan.findAll({ where: { id: req.params.id } })
        // const total = durasi * lap.harga

        const ubah = await Sewa.update({ user_id, lapangan, durasi, total }, { where: { id: sewa_id } })
        return res.json(ubah)
    }

    static async batalSewa(req, res) {
        const sewa_id = req.params.id

        const batal = await Sewa.destroy({ where: { id: sewa_id } })
    }

}