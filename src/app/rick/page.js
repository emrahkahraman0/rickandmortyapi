import Link from "next/link";
import Image from "next/image";

import Search from "@/templates/Search";
import Pagination from "@/templates/Pagination";

async function getCharacters(page = 1, search = "") {
  const url = `https://rickandmortyapi.com/api/character?page=${page}&name=${search}`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    return {
      results: [],
      info: { pages: 0 },
    };
  }

  return response.json();
}

async function Rick({ searchParams }) {
  const params = await searchParams;

  const page = Number(params?.page) || 1;
  const search = params?.search || "";

  const characters = await getCharacters(page, search);

  return (
    <div id="characters">
      <div className="container">
        {/* SEARCH */}

        <Search search={search} />

        {/* CHARACTERS */}

        <div className="characters">
          {characters.results.map((character) => (
            <div className="characters_item" key={character.id}>
              <Link href={`/rick/${character.id}`}>
                <Image
                  width={300}
                  height={300}
                  src={character.image}
                  alt={character.name}
                />
              </Link>

              <h6>
                <Link href={`/rick/${character.id}`}>{character.name}</Link>
              </h6>

              <p>{character.status}</p>
              <p>{character.species}</p>
              <p>{character.gender}</p>

              <Link className="read_more" href={`/rick/${character.id}`}>
                read more
              </Link>
            </div>
          ))}
        </div>

        {/* PAGINATION */}
        <Pagination
          totalPages={characters.info.pages}
          currentPage={page}
          search={search}
        />
      </div>
    </div>
  );
}

export default Rick;
