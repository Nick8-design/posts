
import { useEffect, useState } from "react";
import AddPost from "../components/Addpost";
import PostSection from "../components/Postsection";
import SearchInp from "../components/Searchinp";
import PostCard from "../components/Postcard";


export default function Home(){
    const [searching, setSearching]=useState(false)

    const [post, setpost]=useState({
        id:8,
        title:"dnd"
    })

    return(
        <div className="container pt-5">


        <SearchInp onSearch={()=>{
            setSearching(!searching)

        }

        }   />

        <AddPost/>
        {
            searching===true?<PostCard post={post}/>: <PostSection/>
        }

        

         
        

        </div>
    )
  
}
