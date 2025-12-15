/**
 * Подключение к реальному WebSocket чату.
 * API требует JWT токен и stream key. В текущем UI мы передаем streamId,
 * поэтому используем его как ключ, если реальный streamKey недоступен.
 */
export const connectToChat = (streamKey) => {
  const token = localStorage.getItem("voooch_token");
  if (!token) {
    throw new Error("Для подключения к чату необходим токен");
  }

  const effectiveKey = streamKey ?? "unknown";
  const socket = new WebSocket(
    `wss://vco.cloudrefire.ru/ws/?token=${token}&stream=${effectiveKey}`,
  );

  const bridge = {
    ws: socket,
    listeners: new Set(),
    send(payload) {
      if (this.ws.readyState !== WebSocket.OPEN) return;
      this.ws.send(
        JSON.stringify({
          message: payload?.text ?? "",
        }),
      );
    },
    addEventListener(event, callback) {
      if (event !== "message") return;
      this.listeners.add(callback);
    },
    removeEventListener(event, callback) {
      if (event !== "message") return;
      this.listeners.delete(callback);
    },
    close() {
      this.ws.close();
      this.listeners.clear();
    },
  };

  socket.onmessage = (event) => {
    try {
      const raw = JSON.parse(event.data);
      if (raw.type === "message" || raw.type === "system") {
        const mapped = {
          id: crypto.randomUUID(),
          timestamp: (raw.time ?? Date.now() / 1000) * 1000,
          username: raw.user ?? "system",
          avatarUrl: `https://api.dicebear.com/7.x/thumbs/svg?seed=${raw.user ?? "system"}`,
          text: raw.message,
          role: raw.type === "system" ? "system" : "viewer",
          paid: false,
        };
        bridge.listeners.forEach((listener) =>
          listener(new MessageEvent("message", { data: mapped })),
        );
      } else if (raw.type === "error") {
        console.error("Chat error:", raw.message);
      }
    } catch (err) {
      console.error("Chat parse error", err);
    }
  };

  return bridge;
};

