import { keepPreviousData, useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { fetchPostsPagination } from "../API/api";
import { NavLink } from "react-router-dom";

function PaginationRQ() {
  const [pageNumber, setPageNumber] = useState(0);
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["posts", pageNumber],
    queryFn: () => fetchPostsPagination(pageNumber),
    placeholderData:keepPreviousData  
    // this doestn show loading when fecthing insitead it keeps old data and updates as fresh data arrives 
    //staleTime:60000
    //refetchInterval:1
    
  });
  console.log(data);
// Conditional rendering based on loading, error, and posts data
  if (isPending) return <p>Loading...</p>;
  if (isError) return <p> error : {error} || "Something went wrong!"</p>;
  return (
    <div>
      <ul className="section-accordion">
        {data?.map((curElem) => {
          const { id, title, body } = curElem;
          return (
            <NavLink to={`/rq/${id}`}>
              <li key={id}>
                <p>ID: {id}</p>
                <p>{title}</p>
                <p>{body}</p>
              </li>
            </NavLink>
          );
        })}
      </ul>
      <div className="pagination-section container">
        <button
          disabled={pageNumber === 0 ? true : false}
          onClick={() => setPageNumber((prev) => prev - 3)}
        >
          Prev
        </button>
        <p>{pageNumber /3 +1 }</p>
        <button onClick={() => setPageNumber((prev) => prev + 3)}>Next</button>
      </div>
    </div>
  );
}

export { PaginationRQ };
