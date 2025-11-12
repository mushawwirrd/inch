import { DataTypes } from "sequelize";
import connect from "../config/connect.js";
import Admin from "./admin.js";

const Lapangan = connect.define("Lapangan", {
    user_id : {
        type : DataTypes.INTEGER,
        reference : {
            model : Admin,
            key : "id",
        },
        onUpdate : "CASCADE",
        onDelete : "CASCADE"
    },
    originalName : DataTypes.STRING,
    filePath : DataTypes.STRING,
    mimeType : DataTypes.STRING,
    lapangan : DataTypes.STRING,
    harga : DataTypes.INTEGER,
}, {
    timestamps : false,
    tableName : "lapangan",
})

Lapangan.belongsTo(Admin, {foreignKey : "user_id", targetKey : "id"})

export default Lapangan