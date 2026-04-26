import React, { useEffect, useState } from 'react'

function Post() {

    const [post, setPost] = useState([]);

    useEffect (() => {
   
        fetch('http://localhost:3000/posts')
        .then((data)=> data.json())
        .then((data => setPost(data)))
        .catch(err=> console.log(err))
    },[]);

  return (
    <div className =" d-flex justify-content-center">
    {post.length > 0 ? (
 <div>

    {post.map((post) => (

        <div className="my-4" key={post.id}>
          <div className="d-flex">
            <img className='dp rounded-circle' src={post.user.profilePic} alt="Profile Picture" />   
            <h5>{post.user.username}</h5>
          </div>

          <img className='post-img' src={post.image} alt="Post" />
        <div>
           <i className="bi bi-heart"></i>  
           <i className="bi bi-chat"></i>
           <i className="bi bi-send"></i>     
        </div>

        <div>
         <b>{post.likes}Likes</b>
          </div>
          <p>{post.caption}</p>

        </div>
    ))}
 </div>
    ):(
        <div>
            Loading...
        </div>
    ) }  

    </div> 
  )
}
export default Post