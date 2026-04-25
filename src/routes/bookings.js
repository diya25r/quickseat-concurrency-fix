const express = require('express');
const router  = express.Router();
const bookingService = require('../services/bookingService');
const bookingLimiter = require('../middleware/rateLimiter');

// POST /api/bookings/book
router.post('/book', bookingLimiter, async (req, res, next) => {
  try {
    const { userId, seatId, showId } = req.body;

    if (!userId || !seatId || !showId) {
      return res.status(400).json({
        message: 'userId, seatId, and showId are required'
      });
    }

    const result = await bookingService.createBooking({
      userId: Number(userId),
      seatId: Number(seatId),
      showId: Number(showId)
    });

    if (!result.success) {
      return res.status(result.status).json({
        message: result.message
      });
    }

    res.status(201).json(result.booking);

  } catch (err) {
    next(err);
  }
});

// GET bookings for a show
router.get('/show/:showId', async (req, res, next) => {
  try {
    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();

    const bookings = await prisma.booking.findMany({
      where: { showId: Number(req.params.showId) },
      orderBy: { createdAt: 'asc' }
    });

    res.status(200).json({
      total: bookings.length,
      bookings
    });

  } catch (err) {
    next(err);
  }
});

module.exports = router;