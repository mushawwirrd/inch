import { DataTypes } from "sequelize";
import connect from "../config/connect.js";
import Pelanggan from "./pelanggan.js";

const Sewa = connect.define ("Sewa", {
    user_id : {
        type : DataTypes.INTEGER,
        reference : {
            model : Pelanggan,
            key : "id",
        },
    },
    lapangan : DataTypes.STRING,
    durasi : DataTypes.INTEGER,
    total : DataTypes.INTEGER,
}, {
    timestamps : false,
    tableName : "sewa"
})

Sewa.belongsTo(Pelanggan, {foreignKey : "user_id", targetKey : "id"})

export default Sewa