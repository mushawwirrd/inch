import { DataTypes } from "sequelize";
import connect from "../config/connect.js";
import Admin from "./admin.js";

const Dokter = connect.define("Dokter", {
    user_id: {
        type: DataTypes.INTEGER,
        reference: {
            model: Admin,
            key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
    },
    originalName: DataTypes.STRING,
    filePath: DataTypes.STRING,
    mimeType: DataTypes.STRING,
    nama: DataTypes.STRING,
    specialis: DataTypes.STRING,
    jam: DataTypes.TIME,
    tanggal: DataTypes.DATE
}, {
    timestamps: false,
    tableName: "dokter",
})

Dokter.belongsTo(Admin, { foreignKey: "user_id", targetKey: "id" })

export default Dokter