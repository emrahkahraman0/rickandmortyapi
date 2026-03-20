import Link from "next/link";

function Pagination({ totalPages, currentPage, search }) {
  const pageGroup = Math.ceil(currentPage / 5);
  const start = (pageGroup - 1) * 5 + 1;
  const end = Math.min(start + 4, totalPages);

  const pages = [];

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return (
    <>
      <div className="pagination">
        {start > 1 && (
          <>
            <Link href={`/rick?page=1&search=${search}`}>1</Link>
            <span> ... </span>
          </>
        )}

        {pages.map((page) => (
          <Link
            key={page}
            href={`/rick?page=${page}&search=${search}`}
            style={{
              marginRight: "10px",
              fontWeight: page === currentPage ? "bold" : "normal",
            }}
          >
            {page}
          </Link>
        ))}

        {end < totalPages && (
          <>
            <span> ... </span>
            <Link href={`/rick?page=${totalPages}&search=${search}`}>
              {totalPages}
            </Link>
          </>
        )}
      </div>
    </>
  );
}

export default Pagination;
