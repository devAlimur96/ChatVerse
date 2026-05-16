import type { NextApiRequest, NextApiResponse } from "next";
import { Server as HttpServer } from "http";
import { Server as SocketIOServer } from "socket.io";
import type { ChatMessage, ActiveUser } from "../../types";

type NextApiResponseServerIO = NextApiResponse & {
  socket: {
    server: HttpServer & {
      io?: SocketIOServer;
    };
  };
};

const activeUsers = new Map<string, ActiveUser>();
const userBySocket = new Map<string, string>();

export default function handler(req: NextApiRequest, res: NextApiResponseServerIO) {
  if (!res.socket.server.io) {
    const io = new SocketIOServer(res.socket.server, {
      path: "/api/socket",
      cors: {
        origin: "*",
      },
    });

    res.socket.server.io = io;

    io.on("connection", (socket) => {
      socket.on("join", ({ name }: { name: string }) => {
        activeUsers.set(name, { id: socket.id, name, online: true });
        userBySocket.set(socket.id, name);
        io.emit("users", Array.from(activeUsers.values()));
      });

      socket.on("group-message", (message: ChatMessage) => {
        io.emit("group-message", message);
      });

      socket.on("private-message", (message: ChatMessage) => {
        const targetName = message.target;
        if (!targetName) {
          return;
        }

        const target = activeUsers.get(targetName);
        if (target) {
          io.to(target.id).emit("private-message", message);
        }

        socket.emit("private-message", message);
      });

      socket.on(
        "typing",
        (payload: { author: string; target?: string | null; isTyping: boolean }) => {
          if (payload.target) {
            const target = activeUsers.get(payload.target);
            if (target) {
              io.to(target.id).emit("typing", {
                author: payload.author,
                target: payload.target,
                isTyping: payload.isTyping,
              });
            }
            return;
          }

          socket.broadcast.emit("typing", {
            author: payload.author,
            isTyping: payload.isTyping,
          });
        }
      );

      socket.on("disconnect", () => {
        const username = userBySocket.get(socket.id);
        if (!username) {
          return;
        }

        activeUsers.delete(username);
        userBySocket.delete(socket.id);
        io.emit("users", Array.from(activeUsers.values()));
      });
    });
  }

  res.end();
}
