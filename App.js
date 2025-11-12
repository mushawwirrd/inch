import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

import router from "./router.js";

dotenv.config()

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use(cors({
    origin : "http://localhost:5173",
    credentials : true,
}))

app.use(router);

app.use("/uploads", express.static("uploads"))

const PORT = process.env.PORT
app.listen(PORT, () => console.log(`App is runggin on PORT ${PORT}`))