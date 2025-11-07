import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, NavLink } from "react-router-dom";
import { fetchInvPost } from "../API/api";

export const IndvRQ = () => {
  const { id } = useParams();
  const queryClient = useQueryClient();
  console.log(typeof id);

  const cachedPost = queryClient
    .getQueryData(["posts"])
    ?.find((post) => String(post.id) == id);
  console.log("Cached posts:", queryClient.getQueryData(["posts"]));
  console.log("Cached post for ID", id, "=>", cachedPost);

  console.log(cachedPost);
  // Now, use it as initialData for your individual query
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["posts", id],
    queryFn: () => fetchInvPost(id),
    initialData: cachedPost, // <--- This prevents refetch if data already exists
    staleTime: 5000,
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message || "Something went wrong!"}</p>;

  return (
    <div className="section-accordion">
      <h1>Post ID Number - {id}</h1>
      <div>
        <p>ID: {data.id}</p>
        <p>Title: {data.title}</p>
        <p>Body: {data.body}</p>
      </div>
      <NavLink to="/rq">
        <button>Go Back</button>
      </NavLink>
    </div>
  );
};


  // Try to find the post from the existing "posts" cache
  /*That’s why your code failed:
queryClient.getQueriesData(['posts'])?.find(post => post.id === id)

Because the thing returned looks like:
[
  [ ['posts'], [ {id:1}, {id:2} ] ],
  [ ['posts', 1], {id:1} ]
]

When .find() runs, it’s iterating over arrays, not post objects — so post.id is undefined.

🧠 Short Analogy


getQueryData(['posts']) → “Give me the single box labeled posts.”


getQueriesData(['posts']) → “Give me all boxes whose labels start with ‘posts’ — and tell me what’s inside each.”

.*/ 



//THIS IS THE TRADITIONAL METHOD , BUT AS WE ALREADY HAVE THE DATA IN CACHE , Y TO REFECT , SO TO SOLVE THIS THE ABOVE CODE IS WRITTEN
/*
import { useQuery } from "@tanstack/react-query";
import { NavLink, useParams } from "react-router-dom";
import { fetchInvPost } from "../API/api";

export const IndvRQ = () => {
  const { id } = useParams();

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["post", id], // useState
    queryFn: () => fetchInvPost(id), // useEffect
  });

  // Conditional rendering based on loading, error, and posts data
  if (isPending) return <p>Loading...</p>;
  if (isError) return <p> Error: {error.message || "Something went wrong!"}</p>;

  return (
    <div className="section-accordion">
      <h1>Post ID Number - {id}</h1>
      <div>
        <p>ID: {data.id}</p>
        <p>Title: {data.title}</p>
        <p>Body: {data.body}</p>
      </div>
      <NavLink to="/rq">
        <button>Go Back</button>
      </NavLink>
    </div>
  );
};
*/
