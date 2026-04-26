import React from 'react'
import {useParams, Link, useNavigate} from 'react-router-dom'
import { useState, useEffect } from 'react';

function Viewstory() {

  const {id, tot} = useParams()

  const navigate = useNavigate();

  const [story, setStory] = useState(null);

  useEffect(() => {
    // Fetch the story data based on the ID
    fetch(`http://localhost:3000/story/${id}`)
      .then(data => data.json())
      .then(data => setStory(data))
      .catch(err => console.error(err));

  }, [id]);

  if (id > tot || id <= 0) {
    navigate('/')
  }


  return (
    <div>
        {story ? <div className="d-flex justify-content-center align-items-center ">
            <Link to={`/story/${Number(id) - 1}/${tot}`}><i className="bi bi-arrow-left-circle"></i></Link> 
            <img className='vh-100' src={story.image} alt="Story Image"/>
            <Link to = {`/story/${Number(id)+1}/${tot}`}><i className="bi bi-arrow-right-circle"></i></Link>
        </div> :
        
        
        <div>Loading...</div>}
    </div>
  )
}

export default Viewstory