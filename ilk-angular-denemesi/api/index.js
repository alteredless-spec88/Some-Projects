import dotenv from "dotenv"
dotenv.config()

import express, { request } from "express"
import pkg from 'pg'
import cookieParser from "cookie-parser"
import authRoute from "./routes/auth.js"
import listingRoute from "./routes/listing.js"
import reservationRoute from "./routes/reservations.js"
import uploadRoute from "./routes/upload.js"
import cors from "cors"
import {PrismaClient} from "@prisma/client"
import {PrismaPg} from "@prisma/adapter-pg"
import { createClient } from 'redis';


const {Pool} = pkg 
if (!process.env.DATABASE_URL) {
    throw new Error( ".env not loaded or DATABASE_URL is missing" )
}

const pool = new Pool ({
    connectionString: process.env.DATABASE_URL
})

const adapter = new PrismaPg(pool)
export const prisma = new PrismaClient ({
    adapter
})

/*
export const redis = createClient({url: process.env.REDIS_URL})
redis.on('connect', ()=> console.log("[Redis] connected") )
redis.on('error', (err)=> console.log("[Redis] error", err) )
await redis.connect()
*/
const allowedOrigins =[
    'http://localhost:4200',
    'https://example.com'
]
const app = express()
app.use("/uploads", express.static("uploads"))
app.use(cookieParser())

// 26.06.2026 16.02 Cuma - O kadar vakit harcadım ki database mevzusunu batırdığımı düşündüm fakat neon db sayfasına girince postman çalıştı ve günümü güzelleştirdi.

app.use(cors({

    /* origin: "http://localhost:4200", */ /* Bu sol taraftaki kısım yapay zeka tarafından tavsiye edildi, 
    aşağıdaki kısım orijinal kod bloğuna ait eğer server'da çalışsın istiyorsak aşağıdaki ayrıca...

    app.use(cors({ ...... })) kadar olan parantezler de dahil, iç kısmı yorum satırı yapmalıyız. */

  /*  origin:(requestOrigin, callback) => {
        if (allowedOrigins.includes(requestOrigin)) {
            callback(null, requestOrigin);
        } else {
            callback(new Error('Not Allowed By CORS'));
        }
    },
  */
    origin: true,
    credentials: true,
}))

app.use(express.json());


app.use("/api/auth", authRoute)
app.use("/api/listings", listingRoute)
app.use("/api/reservations", reservationRoute)
app.use("/api/upload", uploadRoute)

app.listen(3000, () => {
    console.log("Server is running!")
})
