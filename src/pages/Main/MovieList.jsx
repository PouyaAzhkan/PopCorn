import React, { useState } from "react";
import { MovieCard } from "./MovieCard";
import { useEffect } from "react";

const MovieList = ({ movie, setMovie, setLoading, setError, query, selectId, setSelectId }) => {
  const [isOpen, setisOpen] = useState(true);

  const handleSelectMovie = (id) => {
     setSelectId((selectId) => (selectId === id ? null : id))
  }

  return (
    <div className="box">
      <button className="btn-toggle" onClick={() => setisOpen((open) => !open)}>
        {isOpen ? "-" : "+"}
      </button>
      {isOpen && (
        <ul className="list list-movies">
          {movie.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              imdbID={movie.imdbID}
              MovieImage={movie.Poster}
              MovieName={movie.Title}
              CreateTime={movie.Year}
              handleSelectMovie={handleSelectMovie}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export { MovieList };
