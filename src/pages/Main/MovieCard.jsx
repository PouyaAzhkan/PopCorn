import React from "react";

const MovieCard = ({ MovieImage, MovieName, CreateTime, handleSelectMovie, imdbID }) => {
  return (
    <li onClick={() => handleSelectMovie(imdbID)}>
      <img src={MovieImage} />
      <h3>{MovieName}</h3>
      <div>
        <p>
          <span>📅</span>
          <span>{CreateTime}</span>
        </p>
      </div>
    </li>
  );
};

export { MovieCard };
