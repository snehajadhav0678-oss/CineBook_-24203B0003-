const Movie = require('../models/Movie');

// Create Movie
exports.createMovie = async (req, res) => {
  try {
    const { title, description, genre, duration, releaseDate, language, rating, posterUrl } = req.body;

    const movie = new Movie({
      title,
      description,
      genre,
      duration,
      releaseDate,
      language,
      rating,
      posterUrl,
    });

    await movie.save();

    res.status(201).json({
      message: 'Movie created successfully',
      movie,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get All Movies
exports.getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();

    res.status(200).json({
      message: 'Movies fetched successfully',
      movies,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Movie by ID
exports.getMovieById = async (req, res) => {
  try {
    const { id } = req.params;

    const movie = await Movie.findById(id);

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.status(200).json({
      message: 'Movie fetched successfully',
      movie,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete Movie
exports.deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const movie = await Movie.findByIdAndDelete(id);

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.status(200).json({
      message: 'Movie deleted successfully',
      movie,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
