import { createServer } from "http";
import { parse } from "url";
import next from "next";
import { Server as SocketIOServer } from "socket.io";
import { setupSocketHandlers } from "./server/socket-handler";

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();
const port = parseInt(process.env.PORT || "3000", 10);

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    const parsedUrl = parse(req.url!, true);
    handle(req, res, parsedUrl);
  });

  const io = new SocketIOServer(httpServer, {
    cors: dev ? { origin: "*" } : undefined,
  });

  setupSocketHandlers(io);

  httpServer.listen(port, () => {
    console.log(
      `> GreenPoker ready on http://localhost:${port} [${dev ? "dev" : "production"}]`
    );
  });
});
