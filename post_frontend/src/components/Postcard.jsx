import '../css/Postcard.css'


export default function PostCard({ post, onDelete }) {

    return (
      <div className="mt-5 card py-2 px-4 rounded-4 bg-light postcard">
        <p>ID : {post.id}</p>
        <p className='title'>Title : {post.title}</p>
  

       
        <i className="fa-regular fa-trash-can mt-3 me-3 remove"
          
          data-bs-toggle="modal"
           data-bs-target="#DeleteModal"

           onClick={onDelete}
       
       
       ></i>



      </div>
    );
  }
  