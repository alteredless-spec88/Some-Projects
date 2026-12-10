import { prisma } from "../index.js"

export const createReservation = async (req, res) => {
    const {listingId, startDate, endDate, totalPrice} = req.body
    if (!listingId || !startDate || !endDate || !totalPrice) {
        return res.status(400).json({ error: 'Missing required fields' })
    }
    console.log("req.user", req.user)
    
    const listingAndReservation = await prisma.listing.update ({
        where : {id: listingId},
        data: {
            reservations: {
                create: {
                    userId: req.user.userId,
                    startDate: new Date(startDate),
                    endDate: new Date(endDate),
                    totalPrice,
                }
            }
        }
    })

    return res.status(201).json({
        id: listingAndReservation.id,
        userId: listingAndReservation.userId,
        listingId: listingAndReservation.listingId,
        startDate: listingAndReservation.startDate,
        endDate: listingAndReservation.endDate,
        totalPrice: listingAndReservation.totalPrice,
    })
}


export const deleteReservation = async (req, res) => {
    const {id} = req.params
    const reservation = await prisma.reservation.findUnique({
        where: {id: parseInt(id)},
        include: {listing: true}
    })

    if (!reservation) {
        return res.status(404).json({error : 'Reservation Not Found'})
    }

    const isGuest = reservation.userId === req.user.userId
    const isHost = reservation.listing.userId === req.user.userId
    if (!isHost && !isGuest) {
        return res.status(403).json({error : 'Unauthorized'})
    }

    await prisma.reservation.delete({
        where:{ id: parseInt(id) }
    })
    
    return res.status(200).json({ deleted: true })
}

export const getReservations = async (req, res) => {
    const {listingId, userId, authorId } = req.query

    const where = {}

    if (listingId) {
        where.listingId = parseInt(listingId)
    }

    if (userId) {
        where.userId = parseInt(userId)
    }

    if (authorId) {
        where.listing = {
            userId: parseInt(authorId)
        }
    }

    const reservations = await prisma.reservation.findMany({
        where,
        include: {
            listing: true
        },
        orderBy: {
            createdAt: 'desc'
        }
    })

    return res.status(200).json(reservations)
}