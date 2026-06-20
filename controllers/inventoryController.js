const inventory = require("../model/inventoryData");

// Get all items
exports.getItems = (req, res) => {
  let result = inventory;

  const { category, search } = req.query;

  if (category) {
    result = result.filter(
      item => item.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (search) {
    result = result.filter(
      item => item.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json({
    success: true,
    data: result
  });
};

// Get one item
exports.getItem = (req, res) => {
  const item = inventory.find(
    item => item.id === parseInt(req.params.id)
  );

  if (!item) {
    return res.status(404).json({
      success: false,
      message: "Item not found"
    });
  }

  res.json({
    success: true,
    data: item
  });
};

// Add item
exports.addItem = (req, res) => {
  const { name, category, quantity } = req.body;

  const item = {
    id: Date.now(),
    name,
    category,
    quantity
  };

  inventory.push(item);

  res.status(201).json({
    success: true,
    data: item
  });
};

// Update item
exports.updateItem = (req, res) => {
  const item = inventory.find(
    item => item.id === parseInt(req.params.id)
  );

  if (!item) {
    return res.status(404).json({
      success: false,
      message: "Item not found"
    });
  }

  item.name = req.body.name;
  item.category = req.body.category;
  item.quantity = req.body.quantity;

  res.json({
    success: true,
    data: item
  });
};

// Delete item
exports.deleteItem = (req, res) => {
  const index = inventory.findIndex(
    item => item.id === parseInt(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Item not found"
    });
  }

  inventory.splice(index, 1);

  res.json({
    success: true,
    message: "Item deleted"
  });
};