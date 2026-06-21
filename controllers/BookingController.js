const Booking = require('../models/Booking');
const Show = require('../models/Show');
const User = require('../models/User');

// Create Booking
exports.createBooking = async (req, res) => {
  try {
    const { showId, seatsBooked } = req.body;
    const userId = req.user.userId;

    // Validate user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Validate show exists
    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }

    // Check available seats
    if (show.availableSeats < seatsBooked) {
      return res.status(400).json({ message: 'Not enough seats available' });
    }

    // Create booking
    const totalPrice = show.price * seatsBooked;
    const booking = new Booking({
      userId,
      showId,
      seatsBooked,
      totalPrice,
    });

    await booking.save();

    // Update available seats
    show.availableSeats -= seatsBooked;
    await show.save();

    await booking.populate('userId showId');

    res.status(201).json({
      message: 'Booking created successfully',
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get All Bookings
exports.getBookings = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Get user's bookings
    const bookings = await Booking.find({ userId }).populate('userId showId');

    res.status(200).json({
      message: 'Bookings fetched successfully',
      bookings,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete Booking
exports.deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    // Find booking
    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Verify user owns this booking
    if (booking.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Unauthorized to delete this booking' });
    }

    // Update show available seats
    const show = await Show.findById(booking.showId);
    if (show) {
      show.availableSeats += booking.seatsBooked;
      await show.save();
    }

    await Booking.findByIdAndDelete(id);

    res.status(200).json({
      message: 'Booking cancelled successfully',
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
