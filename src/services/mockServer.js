const users = new Map();
const passwords = new Map();
const resetSessions = new Map();

const categories = [
  { id: "dota2", title: "Dota 2", viewers: 32000 },
  { id: "cs2", title: "Counter Strike 2", viewers: 28000 },
  { id: "valorant", title: "Valorant", viewers: 17000 },
  { id: "irl", title: "IRL", viewers: 12000 },
  { id: "just-chatting", title: "Just Chatting", viewers: 45000 },
];

const fallbackCategory =
  categories[0] || { id: "default", title: "Just Chatting", viewers: 0 };

const streams = Array.from({ length: 18 }).map((_, idx) => {
  const id = `stream-${idx + 1}`;
  const category = categories[idx % categories.length] ?? fallbackCategory;
  const nickname = `player${idx + 1}`;
  const streamer = {
    id: `u-${idx + 1}`,
    nickname,
    avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${nickname}`,
    followers: 1000 + idx * 120,
    online: idx % 3 === 0,
  };
  const stream = {
    id,
    title: `Очень длинное название стрима ${idx + 1}`,
    category: category.title,
    language: idx % 2 === 0 ? "ru" : "en",
    viewers: 500 + idx * 40,
    thumbnailUrl: `https://images.unsplash.com/photo-1522120690017-81a2da06ab7d?auto=format&fit=crop&w=800&q=60&sig=${idx}`,
    streamer,
    tags: ["fps", "competitive", category.title],
    isLive: idx % 2 === 0,
    startedAt: Date.now() - idx * 3600 * 1000,
  };
  return stream;
});

const topStreamers = streams.slice(0, 8).map((stream) => ({
  ...stream.streamer,
  currentStreamId: stream.id,
  online: stream.isLive,
}));

function delay(data, ms = 450) {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

export const mockServer = {
  async register(payload) {
    if (users.has(payload.email)) {
      throw new Error("Email уже используется");
    }
    const profile = {
      id: crypto.randomUUID(),
      nickname: payload.nickname,
      email: payload.email,
      avatarUrl: `https://api.dicebear.com/7.x/identicon/svg?seed=${payload.nickname}`,
      followers: 0,
      isStreamer: true,
      bio: "",
    };
    users.set(payload.email, profile);
    passwords.set(payload.email, payload.password);
    return delay({ user: profile, token: crypto.randomUUID() });
  },
  async login(payload) {
    const entry = Array.from(users.values()).find(
      (item) =>
        item.email === payload.identifier || item.nickname === payload.identifier,
    );
    if (!entry) {
      throw new Error("Пользователь не найден");
    }
    if (passwords.get(entry.email) !== payload.password) {
      throw new Error("Неверный пароль");
    }
    return delay({ user: entry, token: crypto.randomUUID() });
  },
  async fetchProfile(token) {
    if (!token) throw new Error("Нет токена");
    const profile = users.values().next().value;
    if (!profile) {
      throw new Error("Профиль не найден");
    }
    return delay(profile);
  },
  async requestPasswordReset(email) {
    if (!users.has(email)) throw new Error("Пользователь не найден");
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const sessionId = crypto.randomUUID();
    resetSessions.set(sessionId, {
      email,
      code,
      sessionId,
      expiresAt: Date.now() + 10 * 60 * 1000,
    });
    return delay({ sessionId, code }); // returning code for demo
  },
  async verifyPasswordCode(sessionId, code) {
    const session = resetSessions.get(sessionId);
    if (!session || session.expiresAt < Date.now()) {
      throw new Error("Код истёк");
    }
    if (session.code !== code) {
      throw new Error("Неверный код");
    }
    return delay({ ok: true });
  },
  async confirmPassword(sessionId, password) {
    const session = resetSessions.get(sessionId);
    if (!session) throw new Error("Сессия не найдена");
    passwords.set(session.email, password);
    resetSessions.delete(sessionId);
    return delay({ ok: true });
  },
  async fetchStreams(params) {
    const pageSize = 6;
    const startIndex = params.cursor ? Number(params.cursor) : 0;
    const filtered = streams.filter((stream) => {
      if (params.category && stream.category !== params.category) return false;
      if (params.language && stream.language !== params.language) return false;
      return true;
    });
    const items = filtered.slice(startIndex, startIndex + pageSize);
    const nextCursor =
      startIndex + pageSize < filtered.length
        ? String(startIndex + pageSize)
        : null;
    return delay({ items, nextCursor });
  },
  async fetchStreamById(id) {
    const stream = streams.find((item) => item.id === id);
    if (!stream) throw new Error("Стрим не найден");
    return delay(stream);
  },
  async fetchTopStreamers() {
    return delay(topStreamers);
  },
  async fetchCategories() {
    return delay(categories);
  },
  async fetchStreamerProfile(nickname) {
    const stream = streams.find((item) => item.streamer.nickname === nickname);
    if (!stream) {
      throw new Error("Стример не найден");
    }
    return delay({
      streamer: stream.streamer,
      live: stream.isLive ? stream : null,
      upcoming: [],
      history: streams.slice(0, 6),
    });
  },
  async createClip(streamId) {
    return delay({
      clipId: crypto.randomUUID(),
      streamId,
      url: `https://voooch.cdn/clips/${streamId}/${Date.now()}`,
    });
  },
  async fetchStreamKey() {
    const key = `voooch_live_${crypto.randomUUID().slice(0, 8)}`;
    return delay({ key });
  },
  async regenerateStreamKey() {
    return delay({ key: `voooch_live_${crypto.randomUUID().slice(0, 8)}` });
  },
};

