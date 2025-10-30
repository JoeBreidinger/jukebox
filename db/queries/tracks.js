// importing db to communicate with server
import db from "#db/client";
// queries the db to post a new track
export async function createTrack(name, durationMs) {
  const SQL = `
    INSERT INTO tracks
        (name, duration_ms)
    VALUES
        ($1, $2)
    RETURNING *`;
  const {
    rows: [track],
  } = await db.query(SQL, [name, durationMs]);
  return track;
}
// queries the db to select all tracks
export async function getTracks() {
  const SQL = `
    SELECT *
    FROM tracks`;
  const { rows: tracks } = await db.query(SQL);
  return tracks;
}
// queries the db to select a specific track by it's ID integer
export async function getTracksById(id) {
  const SQL = `
    SELECT *
    FROM tracks
    WHERE id = $1`;
  const {
    rows: [track],
  } = await db.query(SQL, [id]);
  return track;
}
// queries the db to join tables and select the tracks according to their shared playlist ID
export async function getTracksByPlaylistId(id) {
  const SQL = `
    SELECT tracks.*
    FROM
        tracks
        JOIN playlist_tracks ON playlist_tracks.id = tracks.id
        JOIN playlist_tracks ON playlist.id = playlist_tracks.id
    WHERE
        playlist.id = $1`;
  const { rows: tracks } = await db.query(SQL, [id]);
  return tracks;
}
