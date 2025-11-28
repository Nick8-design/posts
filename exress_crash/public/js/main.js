const output = document.querySelector('#output')
const button = document.querySelector('#get-posts-btn')
const form = document.querySelector('#add-post-form')


async function showPosts() {
    try {
        const res = await fetch("http://127.0.0.1:8000/api/posts")

        if(!res.ok){
            throw new Error('Failed to fetch posts')
        }
    
        const posts= await res.json()
    
        output.innerHTML=''
    
        posts.forEach(p => {
            
            const PosteLE=document.createElement('div')
            PosteLE.textContent=p.title
            output.appendChild(PosteLE)
        });
    
    } catch (error) {
        console.log(`Erro fetching posts ${error}`)
    }
    
  
}

async function addPost(e) {
    e.preventDefault()

    const formData=new FormData(this)
    const title =formData.get('title')

    try {
        const res = await fetch("http://127.0.0.1:8000/api/posts", {
                method:'POST',
                headers: {
                    "Content-Type": "application/json",
                  },
                body:JSON.stringify({
                    title
                })
            }
        )



        if(!res.ok){
            throw new Error('Failed to addd a post')
        }
    
        const newPost= await res.json()
        const PosteLE=document.createElement('div')
        PosteLE.textContent=newPost.title
        output.appendChild(PosteLE)


        showPosts()
    } catch (error) {
        console.log(`Erro adding posts ${error}`)
    }

    
}


button.addEventListener("click",showPosts)

form.addEventListener("submit",addPost)
