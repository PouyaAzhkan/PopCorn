import { useState, useEffect } from "react";
const KEY = "8fd50a70";

export const useFetchMovie = (query) => {
  const [movie, setMovie] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchMovie = async () => {
      try {
        setLoading(true);
        setError("");
        const Response = await fetch(
          `http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
          { signal: controller.signal }
        );
        if (!Response.ok) throw new Error("Feild to fetch data");
        const data = await Response.json();
        if (data.Response === "False") throw new Error("Not Movie Founded");
        setMovie(data.Search);
      } catch (error) {
        setError(error.message || "something went wrong");
      } finally {
        setLoading(false);
        setError("");
      }
    };
    if (query.length < 3) {
      setMovie([]);
      setError("");
      return;
    }
    
    fetchMovie();

    return () => {
      controller.abort()
    }
  }, [query]);

  return { movie, setMovie, loading, setLoading, error, setError };
};
