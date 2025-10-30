// initializing the express router to create custom routes in our api
import express from "express";
const router = express.Router();
export default router;

import {
  createPlaylist,
  getPlaylists,
  getPlaylistById,
} from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { getTracksByPlaylistId } from "#db/queries/tracks";

// Playlist routes
// route to get all playlists
router.get("/", async (req, res) => {
  const playlists = await getPlaylists();
  res.send(playlists);
});

// route to post a new playlist to db
router.post("/", async (req, res) => {
  if (!req.body) return res.status(400).send("Missing request body");

  const { name, description } = req.body;
  if (!name || !description)
    return res.status(400).send("Missing parameters: name, description");

  const playlist = await createPlaylist(name, description);
  res.status(201).send(playlist);
});

// middleware to parse ID
router.param("id", async (req, res, next, id) => {
  const playlist = await getPlaylistById(id);
  if (!playlist) return res.status(404).send("Playlist not found :(");

  req.playlist = playlist;
  next();
});

// routing to specific playlist by ID
router.get("/:id", (req, res) => {
  res.send(req.playlist);
});

// routing to playlistId (joined table) and getting a track by its ID from that playlist table
router.get("/:id/tracks", async (req, res) => {
  const tracks = await getTracksByPlaylistId(req.playlist.id);
  res.send(tracks);
});

// route to post new track to a playlist within the db
router.post("/:id/tracks", async (req, res) => {
  if (!req.body) return res.status(400).send("Missing request body");

  const { trackId } = req.body;
  if (!trackId) return res.status(400).send("Request body missing: trackId");

  const playlistTrack = await createPlaylistTrack(req.playlist.id, trackId);
  res.status(201).send(playlistTrack);
});
