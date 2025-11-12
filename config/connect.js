import Sequelize from "sequelize"

const connect = new Sequelize("futsal_full", "root", "071Januarii!",{
    host : "localhost",
    dialect : "mysql"
})

export default connect