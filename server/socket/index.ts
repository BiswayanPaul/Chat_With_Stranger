import { createServer } from "http";
import { Server } from "socket.io";

import { matchmaking } from "./matchmaking";
import { SOCKET_EVENTS } from "@/lib/socket/events";

const httpServer = createServer();

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:3000",
  },
});

io.on("connection", (socket) => {
  socket.onAny((event, ...args) => {
    matchmaking.getDebugState();
    console.log("EVENT:", event, "FROM:", socket.id);
  });
  console.log(`User connected: ${socket.id}`);

  const partner = matchmaking.addUser(socket.id);

  if (partner) {
    io.to(socket.id).emit(SOCKET_EVENTS.MATCHED);
    io.to(partner).emit(SOCKET_EVENTS.MATCHED);
  } else {
    socket.emit(SOCKET_EVENTS.WAITING);
  }

  socket.on(SOCKET_EVENTS.MESSAGE, (text: string) => {
    matchmaking.getDebugState();
    console.log(`Message from ${socket.id}: ${text}`);
    const partner = matchmaking.getPartner(socket.id);
    console.log(`Partner found: ${partner}`);

    if (!partner) {
      console.log("No partner found");
      return;
    }

    io.to(partner).emit(SOCKET_EVENTS.MESSAGE, text);
    console.log(`Forwarded message to ${partner}`);
  });

  socket.on(SOCKET_EVENTS.NEXT, () => {
    matchmaking.getDebugState();
    const oldPartner = matchmaking.removePair(socket.id);

    // Notify old partner they've been skipped
    if (oldPartner) {
      io.to(oldPartner).emit(SOCKET_EVENTS.PARTNER_LEFT);
    }

    // Step 1: Try to match the SKIPPER first with whoever is already in the queue.
    // This is the intended UX — the person who hits Next gets the new stranger.
    const newPartner = matchmaking.addUser(socket.id);

    if (newPartner) {
      io.to(socket.id).emit(SOCKET_EVENTS.MATCHED);
      io.to(newPartner).emit(SOCKET_EVENTS.MATCHED);
    } else {
      io.to(socket.id).emit(SOCKET_EVENTS.WAITING);
    }

    // Step 2: AFTER the skipper has been matched/queued, put the old partner
    // back so they don't match with the skipper again.
    if (oldPartner) {
      const oldPartnerNewMatch = matchmaking.addUser(oldPartner);
      if (oldPartnerNewMatch) {
        io.to(oldPartner).emit(SOCKET_EVENTS.MATCHED);
        io.to(oldPartnerNewMatch).emit(SOCKET_EVENTS.MATCHED);
      }
      // If null, old partner is now waiting — no emit needed (PARTNER_LEFT already sent)
    }
  });

  socket.on("disconnect", () => {
    matchmaking.getDebugState();
    const partner = matchmaking.removeUser(socket.id);
    if (partner) {
      io.to(partner).emit(SOCKET_EVENTS.PARTNER_LEFT);
    }
    console.log(`User disconnected: ${socket.id}`);
  });
});

httpServer.listen(4000, () => {
  console.log("Socket server running on port 4000");
});
