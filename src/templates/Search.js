import React from "react";

function Search({ search }) {
  return (
    <>
      <form method="GET">
        <input type="hidden" name="page" value="1" />

        <input
          type="text"
          name="search"
          placeholder="Search character..."
          defaultValue={search}
        />

        <button type="submit">Search</button>
      </form>
    </>
  );
}

export default Search;
