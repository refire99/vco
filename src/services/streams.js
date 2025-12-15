import { simulate } from "./api";
import { mockServer } from "./mockServer";

export const fetchStreams = (params) => simulate(() => mockServer.fetchStreams(params));

export const fetchStreamDetail = (id) =>
  simulate(() => mockServer.fetchStreamById(id));

export const fetchTopStreamers = () =>
  simulate(() => mockServer.fetchTopStreamers());

export const fetchCategories = () =>
  simulate(() => mockServer.fetchCategories());

export const fetchStreamerProfile = (nickname) =>
  simulate(() => mockServer.fetchStreamerProfile(nickname));

export const createClip = (streamId) =>
  simulate(() => mockServer.createClip(streamId));

export const fetchStreamKey = () =>
  simulate(() => mockServer.fetchStreamKey());

export const regenerateStreamKey = () =>
  simulate(() => mockServer.regenerateStreamKey());

