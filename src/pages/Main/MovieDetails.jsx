import React, { useEffect, useRef, useState } from "react";
import { Loding } from "../../components/common/LodingComponent/Loding";
import { StarRating } from "./StarRating";
import { useKeyboardKey } from "../../hooks/useKeyboardKey";
const KEY = "8fd50a70";
const MovieDetails = ({ selectId, handleCloseDetails, watchMovie, setWatchMovie, }) => {
  const [movieDetail, setMovieDetail] = useState({});
  const [detailLoading, setDetailLoading] = useState(false);
  const [userRating, setUserRating] = useState(0);

  const isWatch = watchMovie.map((movie) => movie.imdbID).includes(selectId)
  const watchUserRating = watchMovie.find((movie) => movie.imdbID === selectId)?.userRating

  // Api Data Value
  const {
    Title: Title,
    Year: Year,
    Poster: Poster,
    Runtime: Runtime,
    imdbRating,
    Plot: Plot,
    Actors: Actors,
    Released: Released,
    Director: Director,
    Genre: Genre,
  } = movieDetail;
  
  // close the movie detail By the keybord click with Custome hook 
  useKeyboardKey("Escape", handleCloseDetails)

  // fetch data from API
  useEffect(() => {
    const getMovieDetails = async () => {
      setDetailLoading(true);
      const Response = await fetch(
        `http://www.omdbapi.com/?apikey=${KEY}&i=${selectId}`
      );
      const data = await Response.json();
      setMovieDetail(data);
      setDetailLoading(false);
    };
    getMovieDetails();
  }, []);
  
  // the find the decisions of the user rating with useRef
  const countRef = useRef(0)

  useEffect(() => {
    if (userRating) countRef.current ++;
  }, [userRating])

  // add movie to the list of the watch movie
  const handleWatchMovie = (movieDetail) => {
    setWatchMovie((watched) => [...watched, movieDetail])
  };
  // the data that adding to the watch movie list
  const handleAdd = () => {
    const newWatchMovie = {
      imdbID: selectId,
      Title,
      Year,
      Poster,
      imdbRating: Number(imdbRating),
      Runtime: Number(Runtime.split(" ").at(0)),
      userRating,
      countRatingDecisions: countRef.current
    };
    handleWatchMovie(newWatchMovie);
    handleCloseDetails();
  };
 
  // the change title of the site when we go to the movie detail
  useEffect(() => {
    if (!Title) return;
    document.title = `Movie | ${Title}`

    return () => { 
       document.title = "USE-POP-CORN"
    }
  }, [Title])

  return (
    <div className="details">
      {detailLoading ? (
        <Loding />
      ) : (
        <>
          <header>
            <button onClick={() => handleCloseDetails()} className="btn-back">&larr;</button>
            <img src={Poster} />
            <div className="details-overview">
              <h2>{Title}</h2>
              <p> {Released} &bull; {Runtime} </p>
              <p>{Genre}</p>
              <div>
                <span>⭐ </span>
                {imdbRating} imdb Rating
              </div>
            </div>
          </header>
          <section>
            <div className="rating">
              {!isWatch ? (
                <>
                  <StarRating
                    maxRating={10}
                    size={26}
                    StarColor={"#ffd80a"}
                    userRating={userRating}
                    setUserRating={setUserRating}
                  />
                  {userRating > 0 && (
                    <button className="btn-add" onClick={() => handleAdd()}> + Add To List </button>
                  )}
                </>
              ) : (
                <p>you Rate this Movie {watchUserRating} ⭐</p>
              )}
            </div>
            <p>
              <em>{Plot}</em>
            </p>
            <p>
              <strong>Staring :</strong> {Actors}
            </p>
            <p>
              <strong>Directed By :</strong> {Director}
            </p>
          </section>
        </>
      )}
    </div>
  );
};

export { MovieDetails };
