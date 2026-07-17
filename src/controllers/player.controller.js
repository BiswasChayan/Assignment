const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { Player } = require('../models');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /players
const createPlayer = asyncHandler(async (req, res) => {
  const { name, email, country } = req.body;

  if (!name || typeof name !== 'string' || !name.trim()) {
    throw new ApiError(400, 'name is required');
  }
  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email)) {
    throw new ApiError(400, 'A valid email is required');
  }
  if (!country || typeof country !== 'string' || !country.trim()) {
    throw new ApiError(400, 'country is required');
  }

  const existing = await Player.findOne({ where: { email } });
  if (existing) {
    throw new ApiError(409, 'A player with this email already exists');
  }

  const player = await Player.create({ name: name.trim(), email, country: country.trim() });

  res.status(201).json({ success: true, data: player });
});

module.exports = { createPlayer };
