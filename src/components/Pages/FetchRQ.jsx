import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deletePost, fetchPosts, updatePost } from "../api/api";
import { NavLink } from "react-router-dom";
import { useState } from "react";

export const FetchRQ = () => {

const [pageNumber,setPageNumber] = useState(0);

const queryClient = useQueryClient();

const {data,isPending,isError,error} = useQuery({
        queryKey : ['post',pageNumber],
        queryFn :() => fetchPosts(pageNumber),
        placeholderData : keepPreviousData,
        // gcTime : 1000 , //garbagetime in millisecond
        // staleTime : 5000, //staletime in millisecond (5second)
        // refetchInterval : 1000, //to refetch the data from the api either use stale time or refetch
        // refetchIntervalInBackground : true , // if you want to refetch it in the background when you are not in that tab or in different tab
    });

//mutation function to delete the post
const deleteMutation = useMutation({
  mutationFn : (id) => deletePost(id),
  onSuccess:(data,id) => {
    // console.log(data,id);
    queryClient.setQueryData(["post",pageNumber],(curElem) => {
      return curElem?.filter((post) => post.id !== id);
    })
  }
});

//mutation function to update the post
const updateMutation = useMutation({
  mutationFn : (id) => updatePost(id),
  onSuccess:(apidata,postId) => {
    // console.log(data,id);
    queryClient.setQueryData(["post",pageNumber],(postData) => {
      return postData?.map((curPost) => {
          return curPost.id === postId ? {...curPost,title:apidata.data.title} : curPost;
      })
    })
  }
});

if (isPending) return <p>Loading...</p>;
if (isError) return <p>Error : {error.message ||"Something went wrong!"}</p>

    return (
        <div>
          <ul className="section-accordion">
            {data?.map((curElem) => {
              const { id, title, body } = curElem;
              return (
                <li key={id}>
                <NavLink to={`/req/${id}`}>
                  <p>{id}</p>
                  <p>{title}</p>
                  <p>{body}</p>
                </NavLink>
                <button onClick={() => deleteMutation.mutate(id)}>Delete</button>
                <button onClick={() => updateMutation.mutate(id)}>Update</button>
                </li>
              );
            })}
          </ul>

          <div className="pagination-section container">
            <button 
            disabled={pageNumber === 0 ? true : false} 
            onClick={() => setPageNumber((prev) => prev - 3)}>Prev</button>
            <p>{(pageNumber/3) + 1 }</p>
            <button onClick={() => setPageNumber((prev) => prev + 3)}>Next</button>
        
          </div>
        </div>
      );
    };
