import { DataTypes } from "sequelize";
import connect from "../config/connect.js";


const Pelanggan = connect.define("Pelanggan", {
    name : DataTypes.STRING,
    filePath : DataTypes.STRING,
    mimeType : DataTypes.STRING,
    username : DataTypes.STRING,
    email : DataTypes.STRING,
    password : DataTypes.STRING,
}, {
    timestamps : false,
    tableName : "pelanggan"
})

export default Pelanggan