import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { fetchPosts ,deletePost,updatePost} from "../API/api";
import { NavLink } from "react-router-dom";
function TradRQ() {

  const queryClient=useQueryClient()
  // fetching
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    //staleTime:60000
    // refresh and request the api at 1 sec of interval
    //refetchInterval: 1000,
    //refetchIntervalInBackground:true,
  });
  //console.log(data);


// MUTATION 
//DELETE

const deleteMutation = useMutation({
  mutationFn:(id)=>deletePost(id),
  onSuccess:(apiReturnedData , id )=>{
    queryClient.setQueryData(['posts'],(currentEle)=> {
      return currentEle?.filter((post)=>post.id!==id)
    })
    
    
  }
  
})




//update  
const updateMutation = useMutation({
    mutationFn: (id) => updatePost(id),
    onSuccess: (apiData, postId) => {
      console.log(apiData, postId);

      queryClient.setQueryData(["posts"], (postsData) => {
        return postsData?.map((curPost) => {
          return curPost.id === postId
            ? { ...curPost, title: apiData.data.title }
            : curPost;
        });
      });
    },
  });
















  // Conditional rendering based on loading, error, and posts data
  if (isPending) return <p>Loading...</p>;
  if (isError) return <p> error : {error} || "Something went wrong!"</p>;
  return (
    <div>
      <ul className="section-accordion">
        {data?.map((curElem) => {
          const { id, title, body } = curElem;
          return (
             /* actually key shld be in li but as div is the parent element key is written there */
            <div  key={id}>
              
              <NavLink to={`/rq/${id}`}>
                <li>
                  <p>{title}</p>
                  <p>{body}</p>
                </li>
                
              </NavLink>
              <button onClick={()=>deleteMutation.mutate(id)}>Delete</button>
               <button onClick={() => updateMutation.mutate(id)}>Update</button>
            </div>
          );
        })}
      </ul>
    </div>
  );
}

export default TradRQ;
