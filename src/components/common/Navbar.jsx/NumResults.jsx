import React from "react";

const NumResults = ({ tempMovieData, movie, loding, error }) => {
  return (
    <div className="num-results">
      {error ? (
        "Error Result"
      ) : loding ? (
        "Loding"
      ) : (
        <p>
          Found <strong>{movie.length}</strong> Results
        </p>
      )}
    </div>
  );
};

export { NumResults };
