import { useState } from "react";
import { Addpost } from "../routes/Api";

export default function AddPost(){
   const [postId,setId]=useState()
     const [title,setTitle]=useState("" )

     const [error,seterror]=useState("")



     async function add_post(){
    
        const post ={
            id:postId,
            title:title
        }

        Addpost(post)
        .then(res=>{

            if( res.status===201){
                seterror("")
                window.location.reload();

            }else{
                seterror(`Error adding post ${res.status}`)

            }
                
        }
        
        )
       



     }


    return(
        <>
        {
            error!==""?<p className="text-danger">{error}</p>:null

          



        }
        <div className=" mt-4 text-end ">
              <a className="btn btn-success"
               data-bs-toggle="modal"
               data-bs-target="#AddPostModal"
              
            

              >Add Post</a>
        </div>


        <div className="modal fade" id="AddPostModal">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body text-center">
              <h2>Add Post</h2>
             
           <div className="row">  
             <label className="form-label col-2">Id : </label>
             <input
                type="number"
                className="form-control col"
                value={postId}
                placeholder="post id"
                onChange={(e) => 
                    setId(e.target.value)
                }
              />
            </div>

            <div className="row mt-4">
             <label className="form-label col-2">Title : </label>
             <input
                type="text"
                className="form-control col"
                value={title}
                placeholder="post title"
                onChange={(e) => 
                    setTitle(  e.target.value )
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
                onClick={add_post}
              >
                Save
              </button>

            </div>
          </div>
        </div>
      </div>




</>
    
    )
}