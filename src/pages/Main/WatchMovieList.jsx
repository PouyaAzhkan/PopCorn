import React from "react";
import { WatchMovieCard } from "./WatchMovieCard";

const WatchMovieList = ({ watchMovie, handleDeleteWatch }) => {
  return (
    <ul className="list">
      {watchMovie.map((WatchMovie) => (
        <WatchMovieCard
          key={WatchMovie.imdbID}
          imdbID={WatchMovie.imdbID}
          WatchMovieImage={WatchMovie.Poster}
          watchMovieName={WatchMovie.Title}
          watchMovieRating={WatchMovie.imdbRating}
          watchMovieUserRating={WatchMovie.userRating}
          watchMovieRunTime={WatchMovie.Runtime + "min"}
          handleDeleteWatch={handleDeleteWatch}
        />
      ))}
    </ul>
  );
};

export { WatchMovieList };
