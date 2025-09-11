import { useQuery } from "@tanstack/react-query";
import { NavLink, useParams } from "react-router-dom";
import { fetchIndPost } from "../api/api";

export const FetchIndv = () => {
    const {id} =  useParams();
    const {data,isPending,isError,error} = useQuery({
        queryKey : ["posts"],
        queryFn : () => fetchIndPost(id),
    });


    
if (isPending) return <p>Loading...</p>;
if (isError) return <p>Error : {error.message ||"Something went wrong!"}</p>
    return(
        <div className="section-accordion">
                <h1>Post Details Number - {id}</h1>
                <div>
                    <p>ID:{data.id}</p>
                    <p>Title:{data.title}</p>
                    <p>Body: {data.body}</p>
                </div>
                <NavLink to="/req">
                    <button>
                        Go back
                    </button>
                </NavLink>
        </div>
    )
};