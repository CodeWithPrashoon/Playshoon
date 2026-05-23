import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// ONLINE USERS
let onlineUsers = 0;

// ROOMS
let rooms: any = {};

io.on("connection", (socket) => {

  console.log("User Connected");

  // =========================
  // ONLINE USERS
  // =========================

  onlineUsers++;

  io.emit(
    "online-users",
    onlineUsers
  );

  // =========================
  // USER JOINED CHAT
  // =========================

  socket.on(
    "user-joined",
    (username) => {

      console.log(
        `${username} joined chat`
      );

      io.emit(
        "receive-message",
        {
          username: "System",
          text: `${username} joined the chat 🎮`,
          time:
            new Date().toLocaleTimeString(),
        }
      );
    }
  );

  // =========================
  // SEND CHAT MESSAGE
  // =========================

  socket.on(
    "send-message",
    (messageData) => {

      io.emit(
        "receive-message",
        messageData
      );
    }
  );

  // =========================
  // TYPING
  // =========================

  socket.on(
    "typing",
    (username) => {

      socket.broadcast.emit(
        "user-typing",
        username
      );
    }
  );

  // =========================
  // STOP TYPING
  // =========================

  socket.on(
    "stop-typing",
    () => {

      socket.broadcast.emit(
        "user-stop-typing"
      );
    }
  );

  // =========================
  // CREATE ROOM
  // =========================

  socket.on(
    "create-room",
    (roomId) => {

      socket.join(roomId);

      rooms[roomId] = {
        players: ["X"],
        board: Array(9).fill(""),
        turn: "X",
      };

      socket.emit(
        "player-role",
        "X"
      );

      console.log(
        `Room Created: ${roomId}`
      );
    }
  );

  // =========================
  // JOIN ROOM
  // =========================

  socket.on(
    "join-room",
    (roomId) => {

      const room = rooms[roomId];

      if (
        room &&
        room.players.length < 2
      ) {

        socket.join(roomId);

        room.players.push("O");

        socket.emit(
          "player-role",
          "O"
        );

        io.to(roomId).emit(
          "start-game",
          room.board
        );

        console.log(
          `User Joined Room: ${roomId}`
        );
      }
    }
  );

  // =========================
  // MAKE MOVE
  // =========================

  socket.on(
    "make-move",
    ({
      roomId,
      index,
      player,
    }) => {

      const room = rooms[roomId];

      if (!room) return;

      if (
        room.board[index] === ""
      ) {

        room.board[index] = player;

        room.turn =
          player === "X"
            ? "O"
            : "X";

        io.to(roomId).emit(
          "update-board",
          room.board
        );
      }
    }
  );

  // =========================
  // DISCONNECT
  // =========================

  socket.on(
    "disconnect",
    () => {

      onlineUsers--;

      io.emit(
        "online-users",
        onlineUsers
      );

      console.log(
        "User Disconnected"
      );
    }
  );
});

// =========================
// SERVER START
// =========================

server.listen(5000, () => {

  console.log(
    "🔥 Server running on port 5000"
  );

});