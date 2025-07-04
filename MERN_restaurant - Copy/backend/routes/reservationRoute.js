import express from 'express'
import {createReservations,getAllReservations,deleteReservation} from '../controllers/reservationControllers.js'

const router=express.Router()

router.post('/create',createReservations)
router.get('/all',getAllReservations)
router.delete('/delete/:id',deleteReservation)


export default router
