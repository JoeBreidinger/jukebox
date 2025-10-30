import express from "express";
const router = express.Router();
export default router;

import { getTracks, getTracksById } from "#db/queries/tracks";

// Tracks routes
router.get("/", async (req, res) => {
  const tracks = await getTracks();
  res.send(tracks);
});

router.get("/:id", async (req, res) => {
  const track = await getTrackId(req.params.id);
  if (!track) return res.status(404).send("Track not found :(");
  res.send(track);
});
