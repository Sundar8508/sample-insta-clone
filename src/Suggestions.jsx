import axios from 'axios';
import React from 'react'
import { useEffect, useState } from 'react';

function Suggestions() {

  const [Profile, setProfile] = useState([null]);
  const[Suggestions, setSuggestions] = useState([]);
  
      useEffect (() => {
     
          fetch('http://localhost:3000/profile')
          .then((data)=> data.json())
          .then((data => setProfile(data)))
          .catch(err=> console.log(err))

          fetch('http://localhost:3000/suggestions')
          .then((data)=> data.json())
          .then((data => setSuggestions(data)))
          .catch(err=> console.log(err))
      },[]);

const handleFollow = async (id, username) => {
  axios.post('http://localhost:3000/followers', {"id": id, "username": username})
  .then(alert("followed"))
  .catch(err => console.log(err))
}

  return (
    <div>

<div  className ="suggestions w-75 m-4">
   { Profile ? 
      <div className="d-flex">
            <img className='dp rounded-circle' src={Profile.profilePic} alt="Profile Picture" />   
            <h5>{Profile.username}</h5>
            <small className='ms-auto text-primary'>Switch</small>
          </div>
          : <p>Loading...</p>
      }
<div className='d-flex '>
  <p>Suggested For You</p>
  <b className='ms-auto'>See All</b>
</div>


{Suggestions.length > 0 ? (
 <div>

    {Suggestions.map((suggestion) => (

        <div className="my-1" key={suggestion.id}>
          <div className="d-flex">
            <img className='dp rounded-circle' src={suggestion.profilePic} alt="Profile Picture" />   
            <h5>{suggestion.username}</h5>
            <a className="text-primary ms-auto" onClick={() => handleFollow(suggestion.id, suggestion.username)}>
              Follow
            </a>
          </div>

        </div>
    ))}
 </div>
    ):(
        <div>
            Loading...
        </div>
    ) } 

</div>
      </div>
  )
}

export default Suggestions