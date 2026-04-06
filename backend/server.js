const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let energyData = [];
let id = 1;

app.post("/api/energy", (req, res) => {
  const record = { id: id++, ...req.body };

  if (record.consumptionUnits < 0) {
    return res.status(400).json({ message: "Consumption cannot be negative" });
  }

  energyData.push(record);
  res.json(record);
});

app.get("/api/energy", (req, res) => {
  res.json(energyData);
});

app.delete("/api/energy/:id", (req, res) => {
  energyData = energyData.filter(item => item.id != req.params.id);
  res.json({ message: "Deleted successfully" });
});

app.get("/api/energy/filter", (req, res) => {
  const { device } = req.query;

  let result = energyData;

  if (device) {
    result = result.filter(item =>
      item.deviceName.toLowerCase().includes(device.toLowerCase())
    );
  }

  res.json(result);
});

// app.get("/api/energy/paged", (req, res) => {
//   const page = parseInt(req.query.page) || 0;
//   const size = parseInt(req.query.size) || 5;

//   const start = page * size;
//   const end = start + size;

//   res.json(energyData.slice(start, end));
// });


app.get("/api/energy/total", (req, res) => {
  const total = energyData.reduce(
    (sum, item) => sum + Number(item.consumptionUnits),
    0
  );
  res.json(total);
});


app.get("/api/energy/device-usage", (req, res) => {
  const result = {};

  energyData.forEach(item => {
    const key = item.deviceName;
    result[key] = (result[key] || 0) + Number(item.consumptionUnits);
  });

  res.json(result);
});


app.get("/api/energy/hourly", (req, res) => {
  const result = {};

  energyData.forEach(item => {
    const hour = new Date(item.timestamp).getHours();
    result[hour] = (result[hour] || 0) + Number(item.consumptionUnits);
  });

  res.json(result);
});

app.listen(8080, () => console.log("✅ Server running on port 8080"));