const Martyr = require('../models/martyrModel');

exports.getMartyrs = async (req, res) => {
  const { district, name } = req.query;
  let filter = {};
  if (district) filter.district = new RegExp(district, 'i');
  if (name) filter.name = new RegExp(name, 'i');
  const martyrs = await Martyr.find(filter);
  res.json(martyrs);
};