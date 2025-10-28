// server.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.static("public"));

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

console.log("Arduino Power Monitor WebSocket Server Running");

io.on("connection", (socket) => {
  console.log(" Dashboard connected via WebSocket");

  socket.on("disconnect", () => {
    console.log(" Dashboard disconnected");
  });
});

// --- Simulate sensor data ---
setInterval(() => {
  const voltage_v = 230.0;
  const current_a = (Math.random() * (0.05 - 0.03) + 0.03).toFixed(3);
  const consumption_w = (voltage_v * current_a).toFixed(2);
  const hourly_kwh = (consumption_w / 1000).toFixed(4);
  const daily_kwh_proj = (hourly_kwh * 24).toFixed(3);

  const data = {
    voltage_v: parseFloat(voltage_v),
    current_a: parseFloat(current_a),
    consumption_w: parseFloat(consumption_w),
    hourly_kwh: parseFloat(hourly_kwh),
    daily_kwh_proj: parseFloat(daily_kwh_proj),
  };

  io.emit("sensorData", data);
}, 2000);

const PORT = 5000;
server.listen(PORT, () => console.log(`🚀 Server running at http://127.0.0.1:${PORT}`));
