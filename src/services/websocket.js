const emotes = [":rocket:", ":fire:", ":star:", ":wave:"];

class MockChatSocket {
  constructor(streamId) {
    this.listeners = new Set();
    this.intervalId = undefined;
    this.bootstrap();
  }

  bootstrap() {
    this.intervalId = window.setInterval(() => {
      const randomMessage = {
        id: crypto.randomUUID(),
        userId: `guest-${Math.floor(Math.random() * 9999)}`,
        username: `guest${Math.floor(Math.random() * 999)}`,
        avatarUrl: `https://api.dicebear.com/7.x/thumbs/svg?seed=${Math.random()}`,
        text: `${emotes[Math.floor(Math.random() * emotes.length)]} auto message`,
        timestamp: Date.now(),
        role: "viewer",
      };
      this.emit(randomMessage);
    }, 3200);
  }

  emit(data) {
    const event = new MessageEvent("message", { data });
    this.listeners.forEach((listener) => listener(event));
  }

  send(payload) {
    const message = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      ...payload,
    };
    this.emit(message);
  }

  addEventListener(_event, callback) {
    this.listeners.add(callback);
  }

  removeEventListener(_event, callback) {
    this.listeners.delete(callback);
  }

  close() {
    if (this.intervalId) {
      window.clearInterval(this.intervalId);
    }
    this.listeners.clear();
  }
}

export const connectToChat = (streamId) => new MockChatSocket(streamId);

