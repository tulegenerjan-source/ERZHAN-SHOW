
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => {
  res.send("ERZHAN SHOW сервері жұмыс істеп тұр!");
});

io.on("connection", (socket) => {
  console.log("Қатысушы қосылды:", socket.id);

  socket.on("disconnect", () => {
    console.log("Қатысушы шықты:", socket.id);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("ERZHAN SHOW іске қосылды:", PORT);
});
