
export async function GetAllPosts() {
    const response= await fetch ("http://127.0.0.1:8000/api/posts/")

    return response
    
}






export async function Addpost(post) {

    const response= await fetch ("http://127.0.0.1:8000/api/posts/",
     {
        method :"POST",
        headers :{"Content-Type" : "application/json"},
        body :JSON.stringify(post)

     }
    )

    return response



}


export async function Putpost(post) {

  
//   const id=parseInt(post.id)

    const response= await fetch (`http://127.0.0.1:8000/api/posts/${post.id}`,
        {

            method :"PUT",
            headers :{"Content-Type" : "application/json"},
            body :JSON.stringify(post)
    

        }
    )

    return response
       
    
}

export async function Deletepost(post) {
    const response = await fetch (`http://127.0.0.1:8000/api/posts/${post.id}`,
        {
            method : "DELETE"
        }
    )

    return response

    
    
}


export async function Getpost(post) {
    const response= await fetch (`http://127.0.0.1:8000/api/posts/${post.id}`)

    return response
    
}