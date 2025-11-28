import express from 'express'
// import {getAllPosts} from '../controllers/postControllers.js'

const router=express.Router()



let posts=[
    {
        id:1,
        title:"Post One"
    },
    {
        id:2,
        title:"Post Two"
    },
    {
        id:3,
        title:"Post Three"
    }, {
        id:4,
        title:"Post Four"
    },

]



router.get('/',(req,res)=>{
    const limit = parseInt(req.query.limit)

    if(!isNaN(limit)&&limit>0){
        res.status(200).json(posts.slice(0,limit))
    }else{

res.status(200).json(posts)
    }
})


router.get('/:id',(req,res,next)=>{


    const id =parseInt(req.params.id)

    const post = posts.find(p=>p.id===id)

    if(!post){
  
      const error=  new Error(`Post with id ${id} not found`)
      error.status=404
      return next(error)
    }else{

        res.status(200).json(post)
    }

    
    })

router.post("/",(req,res,next)=>{
    console.log(req.body)

    const newPost = {
        id:posts.length +1,
        title:req.body.title

    }

    if(!newPost.title){
      const error=  new Error("Please include a title")
      error.status= 400
      return next(error)
    }else{
        posts.push(newPost)

    }

   

    res.status(201).json(posts)


})


router.put("/:id",(req,res,next)=>{
    const id = parseInt(req.params.id)

    const post =posts.find((p)=>p.id===id)

    if(!post){
    
        const error=  new Error(`Post with id ${id} not found`)
        error.status=404
        return next(error)
    }
    
    post.title = req.body.title

 

        res.status(200).json(posts)
})

router.delete("/:id",(req,res,next)=>{
    const id = parseInt(req.params.id)

    const post =posts.find((p)=>p.id===id)

    if(!post){

        const error=  new Error(`Post with id ${id} not found`)
        error.status=404
        return next(error)
    }
    
    posts= posts.filter((p)=>p.id!==id)

 

        res.status(200).json(posts)
})







    export default router