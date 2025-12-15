import { apiRequest } from "./api";

export const fetchStreams = (params = {}) =>
  apiRequest({
    type: "streams",
    action: "list",
    method: "GET",
    query: params,
  });

export const fetchStreamDetail = (id) =>
  apiRequest({
    type: "streams",
    action: "details",
    method: "GET",
    query: { streamId: id },
  });

export const fetchTopStreamers = () =>
  apiRequest({
    type: "streams",
    action: "top_streamers",
    method: "GET",
  });

export const fetchCategories = () =>
  apiRequest({
    type: "streams",
    action: "categories",
    method: "GET",
  });

export const fetchStreamerProfile = (nickname) =>
  apiRequest({
    type: "streamers",
    action: "profile",
    method: "GET",
    query: { nickname },
  });

export const createClip = (streamId, duration = 30) =>
  apiRequest({
    type: "streams",
    action: "clips_create",
    method: "POST",
    query: { streamId },
    data: { duration },
  });

// API публично не предоставляет отдельные эндпоинты для получения/ротации stream key.
// Возвращаем предсказуемый ответ, чтобы UI не падал.
export const fetchStreamKey = async () => ({
  key: "stream-key-unavailable-in-public-api",
});

export const regenerateStreamKey = async () => ({
  key: "stream-key-unavailable-in-public-api",
});

export const createStream = (payload) =>
  apiRequest({
    type: "streams",
    action: "create",
    method: "POST",
    data: payload,
  });

