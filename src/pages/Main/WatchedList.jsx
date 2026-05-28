import React, { useEffect, useState } from "react";
import { Summary } from "./Summary";
import { WatchMovieList } from "./WatchMovieList";
import { MovieDetails } from "./MovieDetails";
const WatchedList = ({ tempWatchedData, selectId, setSelectId, watchMovie, setWatchMovie }) => {
  const [isOpen2, setIsOpen2] = useState(true);

  const handleCloseDetails = () => {
    setSelectId(null)
  }

  const handleDeleteWatch = (id) => {
    setWatchMovie((watch) => watch.filter((movie) => movie.imdbID !== id))
  }

  // the code About get ratio of the any api property or arrey
  const average = (arr) => arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);
  
  const avgImdbRating = average(watchMovie.map((watch) => watch.imdbRating));
  const avguserRating = average(watchMovie.map((watch) => watch.userRating));
  const avgRunTime = average(watchMovie.map((watch) => watch.Runtime));
  // the code About the get ratio of the any api property or arrey finish

  return (
    <div className="box">
      <button className="btn-toggle" onClick={() => setIsOpen2((open) => !open)}>{isOpen2 ? "-" : "+"}</button>
      {isOpen2 && (
        <>
          {selectId ? (
            <MovieDetails 
                selectId={selectId} 
                handleCloseDetails={handleCloseDetails} 
                watchMovie={watchMovie}
                setWatchMovie={setWatchMovie}
            />
          ) : (
            <>
              <Summary
                watchMovieCount={watchMovie.length}
                avgImdbRating={avgImdbRating}
                avguserRating={avguserRating}
                avgRunTime={avgRunTime}
              />
              <WatchMovieList watchMovie={watchMovie} handleDeleteWatch={handleDeleteWatch}/>
            </>
          )}
        </>
      )}
    </div>
  );
};

export { WatchedList };
