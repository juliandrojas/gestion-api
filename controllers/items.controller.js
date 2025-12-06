const Item = require("../models/Item");

const getItems = async (req, res) => {
  try {
    const items = await Item.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Recurso no encontrado." });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createItem = async (req, res) => {
  try {
    const { title, description } = req.body;
    const item = await Item.create(title, description, req.user.id);
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteItem = async (req, res) => {
  try {
    const item = await Item.deleteById(req.params.id);
    if (!item) return res.status(404).json({ error: "Recurso no encontrado." });
    res.json({ message: "Recurso eliminado." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getItems, getItemById, createItem, deleteItem };
