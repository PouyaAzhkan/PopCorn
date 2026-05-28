import { useEffect, useState } from "react";
import { Navbar } from "./components/common/Navbar.jsx/Navbar";
import { MainPage } from "./pages/Main/MainPage";
import { useFetchMovie } from "./hooks/useFetchMovie";
import { useLocalStorageState } from "./hooks/useLocalStorageState";
// Json of the Movie
const tempMovieData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0133093",
    Title: "The Matrix",
    Year: "1999",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  },
  {
    imdbID: "tt6751668",
    Title: "Parasite",
    Year: "2019",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",
  },
];
// Json of the Movie End
// Json of Warched Movies
const tempWatchedData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: "tt0088763",
    Title: "Back to the Future",
    Year: "1985",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];
// Json of Warched Movies End
const App = () => {
  const [query, setQuery] = useState("");
  const [selectId, setSelectId] = useState(null);

  const [watchMovie, setWatchMovie] = useLocalStorageState("WatchMovies")
  const {movie, setMovie, loading, setLoading, error, setError} = useFetchMovie(query);

  return (
    <>
      <Navbar
        tempMovieData={tempMovieData}
        movie={movie}
        loding={loading}
        error={error}
        query={query}
        setQuery={setQuery}
      />
      <MainPage
        movie={movie}
        setMovie={setMovie}
        tempMovieData={tempMovieData}
        tempWatchedData={tempWatchedData}
        loading={loading}
        setLoading={setLoading}
        error={error}
        setError={setError}
        query={query}
        selectId={selectId}
        setSelectId={setSelectId}
        watchMovie={watchMovie}
        setWatchMovie={setWatchMovie}
      />
    </>
  );
};

export { App };
