import express from "express";
const app = express();
export default app;

// morgan?
// import morgan from "morgan";

// create an express app to use the routes created in api folder
// also where request error handling lives

import tracksRouter from "#api/tracks-routes";
import playlistRouter from "#api/playlists-routes";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// who's morgan?
// api.use(morgan("dev"));

app.use("/tracks", tracksRouter);
app.use("/playlists", playlistRouter);

app.use((err, req, res, next) => {
  // Trying out the switch statement
  // Used when multiple cases are handled the same way
  // switch() { case "" : case "" : default : }
  switch (err.code) {
    // Invalid request types
    case "22P02":
      return res.status(400).send(err.message);
    // Unique constraint violations
    case "23505":
    // Foreign key violation
    case "23503":
      return res.status(400).send(err.detail);
    default:
      next(err);
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong.");
});
