import React from "react";

const WatchMovieCard = ({  WatchMovieImage, watchMovieName, watchMovieRating, imdbID,
                          watchMovieUserRating, watchMovieRunTime, handleDeleteWatch }) => {
  return (
    <li>
      <img src={WatchMovieImage} />
      <h3>{watchMovieName}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{watchMovieRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{watchMovieUserRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{watchMovieRunTime}</span>
        </p>

        <button className="btn-delete" onClick={() => handleDeleteWatch(imdbID)}>X</button>
      </div>
    </li>
  );
};

export { WatchMovieCard };
