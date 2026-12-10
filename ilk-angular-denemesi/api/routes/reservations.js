import express from "express"
//import { login, register } from "../controllers/auth.js"
import { verifyToken } from "../utils/jwt.js"
import { createReservation, deleteReservation, getReservations } from "../controllers/reservation.js"

const router = express.Router()

router.post ("/", verifyToken, createReservation)
router.delete ('/:id', verifyToken, deleteReservation)

router.get('/', getReservations)

export default router