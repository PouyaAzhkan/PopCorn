import React from "react";
import { Logo } from "./Logo";
import { SearchInput } from "./SearchInput";
import { NumResults } from "./NumResults";

const Navbar = ({ tempMovieData, movie, loding, error, query, setQuery }) => {
  return (
    <nav className="nav-bar">
      <Logo />
      <SearchInput query={query} setQuery={setQuery}/>
      <NumResults
        loding={loding}
        movie={movie}
        tempMovieData={tempMovieData}
        error={error}
      />
    </nav>
  );
};

export { Navbar };
