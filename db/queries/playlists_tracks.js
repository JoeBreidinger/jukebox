// import db to communicate with db
import db from "#db/client";

// queries the db to post a new playlist track which is when a track id is paired with a playlist id
export async function createPlaylistTrack(playlistID, trackId) {
  const SQL = `
    INSERT INTO playlists_tracks
        (playlist_id, track_id)
    VALUES
        ($1, $2)
    RETURNING *`;

  const {
    rows: [playlistTrack],
  } = await db.query(SQL, [playlistID, trackId]);
  return playlistTrack;
}
