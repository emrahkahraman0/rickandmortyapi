import Image from "next/image";

async function getCharacter(slug) {
  const response = await fetch(
    `https://rickandmortyapi.com/api/character/${slug}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch character");
  }

  return response.json();
}

async function RickDetail({ params }) {
  const { slug } = await params;

  const characterData = await getCharacter(slug);

  return (
    <div id="teams_details">
      <div className="container">
        <div className="teams_details align_items row row-cols-xl-3 row-cols-lg-3 row-cols-md-2 row-cols-sm-2">
          <div className="teams_details_image">
            <Image
              className="img_fluid"
              width={600}
              height={600}
              src={characterData.image}
              alt={characterData.name}
            />
          </div>

          <div className="teams_details_text">
            <h6>{characterData.name}</h6>
            <p>{characterData.status}</p>
            <p>{characterData.species}</p>
            <p>{characterData.gender}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RickDetail;
