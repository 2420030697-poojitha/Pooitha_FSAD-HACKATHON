const express = require("express");
const router = express.Router();
const Energy = require("../models/Energy");

// CREATE
router.post("/", async (req, res) => {
  try {
    const { deviceName, consumptionUnits } = req.body;

    if (consumptionUnits < 0) {
      return res.status(400).json({ error: "Invalid value" });
    }

    const data = await Energy.create({ deviceName, consumptionUnits });
    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
});

// READ
router.get("/", async (req, res) => {
  try {
    const data = await Energy.findAll({
      order: [["timestamp", "DESC"]]
    });
    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
});

// ANALYTICS
router.get("/analytics/total", async (req, res) => {
  try {
    const total = await Energy.sum("consumptionUnits");
    res.json({ total: total || 0 });
  } catch (err) {
    res.status(500).json(err);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Energy.destroy({ where: { id: req.params.id } });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;