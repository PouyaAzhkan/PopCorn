import React from "react";
import { MovieList } from "./MovieList";
import { WatchedList } from "./WatchedList";
import { Loding } from "../../components/common/LodingComponent/Loding";
import { ErorMassages } from "../../components/common/Error/ErorMassages";

const MainPage = ({ tempMovieData, tempWatchedData, movie, setMovie, selectId, setWatchMovie,
                    loading, setLoading, error, setError, query, setSelectId, watchMovie }) => {
                      
  return (
    <main className="main">
      {error ? (
        <ErorMassages error={error} />
      ) : loading ? (
        <Loding />
      ) : (
        <MovieList
          movie={movie}
          setMovie={setMovie}
          tempMovieData={tempMovieData}
          loading={loading}
          setLoading={setLoading}
          error={error}
          setError={setError}
          query={query}
          selectId={selectId}
          setSelectId={setSelectId}
        />
      )}  
      <WatchedList 
          tempWatchedData={tempWatchedData} 
          watchMovie={watchMovie} 
          setWatchMovie={setWatchMovie}
          selectId={selectId} 
          setSelectId={setSelectId}
      />
    </main>
  );
};

export { MainPage };
