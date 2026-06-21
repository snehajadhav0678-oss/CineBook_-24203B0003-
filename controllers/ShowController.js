const Show = require('../models/Show');
const Movie = require('../models/Movie');

// Create Show
exports.createShow = async (req, res) => {
  try {
    const { movieId, showTime, theater, seats, price } = req.body;

    // Validate movie exists
    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    const show = new Show({
      movieId,
      showTime,
      theater,
      seats,
      availableSeats: seats,
      price,
    });

    await show.save();
    await show.populate('movieId');

    res.status(201).json({
      message: 'Show created successfully',
      show,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get All Shows
exports.getShows = async (req, res) => {
  try {
    const shows = await Show.find().populate('movieId');

    res.status(200).json({
      message: 'Shows fetched successfully',
      shows,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
