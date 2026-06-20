const validateItem = (req, res, next) => {
  const { name, category, quantity } = req.body;

  if (!name || !category || quantity === undefined) {
    return res.status(400).json({
      success: false,
      message: "Name, category and quantity are required"
    });
  }

  next();
};

module.exports = validateItem;