import { useEffect, useState } from "react";
import PostCard from "./Postcard";
import { Deletepost, GetAllPosts, Putpost } from "../routes/Api";





export default function PostSection(){

  const [postId,setId]=useState()
  const [title,setTitle]=useState("" )


   
    // const [editPost,setEditPost]=useState({
    //     id:0,
    //     title:"" 
    //  })


     const [postToDelete, setPostToDelete] = useState(null);

     const [posts, setposts] = useState([]);

     const [error,seterror] = useState("");

  


     useEffect(()=>{

        GetAllPosts()
        .then(res=>res.json())
        .then(data =>setposts(data))


     },[])

    


    async function handleEdit() {
      // console.log(`post is ${editPost.id } - ${editPost.title}`)

      const updatedpost={
        id:postId,
        title:title
      }


      Putpost(updatedpost)
      .then(res=>{
        if (res.status===200){
          seterror("")
          window.location.reload();

        }else{
          seterror(`Error editing post ${res.status}`)



        }
          
      })
      
    }

    async function handleDelete() {
      // console.log(`post is ${editPost.id } - ${editPost.title}`)

      const deletepost={
        id:postToDelete.id,
        title:postToDelete.title
      }


      Deletepost(deletepost)
      .then(res=>{
        if (res.status===200){
          seterror("")
          window.location.reload();

        }else{
          seterror(`Error deleting post ${res.status}`)



        }
          
      })
      
    }


     


    return(
<>
<div>
  {
        error!==""?<p>{error}</p>:null
  }
</div>
{
  

posts.length===0?<p>No available posts.</p>:
<div className="row"> 
    {



    posts.map( (post)=>(

        <div className="col  m-2 "    
          data-bs-toggle="modal"
          data-bs-target="#EditModal"
          key={post.id} 
          onClick={()=>{

         

            setId(post.id)
            setTitle(post.title)
          }

          }
          
          >
               <PostCard post={post} onDelete={() => {
                setPostToDelete(post)


                const modal = new window.bootstrap.Modal(
                    document.getElementById("EditModal")
                  );
                
                  modal.hide();
             
            }
            } />
    
        </div>
       
    )
  



    )
}
    </div>  

}




    <div className="modal fade" id="EditModal">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body text-center">
              <h2>Edit Post</h2>
             
           <div className="row">  
             <label className="form-label col-2">Id : </label>
             <input
                type="number"
                className="form-control col"
                value={postId}
                // onChange={(e) => 
                //     setPostId(e.target.value)
                // }
              />
            </div>

            <div className="row mt-4">
             <label className="form-label col-2">Title : </label>
             <input
                type="text"
                className="form-control col"
                value={title}
                onChange={(e) => 
                    setTitle(
                 e.target.value
                    )
                }
              />
            </div>


            </div>
            <div className="p-3 d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn btn-success"
                onClick={handleEdit
                }
              >
                Save
              </button>

            </div>
          </div>
        </div>
      </div>




    
            <div className="modal fade" id="DeleteModal">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body text-center">
       
              <h2>Confirm Deletion of Post with id {" "}
              {postToDelete ? postToDelete.id : ""}</h2>

              
              <i className="fa-solid fa-trash text-danger fs-1  "></i>
             
      

            </div>
            <div className="p-3 d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                No
              </button>

              <button
                type="button"
                className="btn btn-danger"
                onClick={ handleDelete
                }
              >
             Yes       
           </button>

            </div>
          </div>
        </div>
      </div>







</>






    )
}