import db from "#db/client";
// queries the db to post a new playlist
export async function createPlaylist(name, description) {
  const SQL = `
    INSERT INTO playlists
        (name, description)
    VALUES
        ($1, $2)
    RETURNING *`;
  const {
    rows: [playlist],
  } = await db.query(SQL, [name, description]);
  return playlist;
}
// queries the db to select all playlists
export async function getPlaylists() {
  const SQL = `
    SELECT *
    FROM playlists`;
  const { rows: playlists } = await db.query(SQL);
  return playlists;
}
// queries the db to select a specific playlist according to its ID integer
export async function getPlaylistsById(id) {
  const SQL = `
    SELECT *
    FROM playlists
    WHERE id = $1`;
  const {
    rows: [playlist],
  } = await db.query(SQL, [id]);
  return playlist;
}
