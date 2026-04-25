const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createBooking = async (data) => {
  try {
    const booking = await prisma.booking.create({
      data
    });

    return {
      success: true,
      booking
    };

  } catch (error) {
    // 🔥 Catch duplicate booking error
    if (error.code === 'P2002') {
      return {
        success: false,
        status: 409,
        message: "Seat already booked"
      };
    }

    // Other errors
    throw error;
  }
};

module.exports = {
  createBooking
};