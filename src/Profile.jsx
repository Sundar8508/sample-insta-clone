import React from 'react'
import axios from 'axios'
import {useState, useEffect} from 'react';

function Profile() {

    const [profile, setProfile] = useState(null);

    const [followers , setFollowers] = useState([]);

    const [unfollowed, setUnfollowed] = useState(0);

    useEffect(() => {
        axios.get('http://localhost:3000/profile')
            .then(data => setProfile(data.data))
            .catch(err => console.log(err));

            axios.get('http://localhost:3000/followers')
            .then(data => setFollowers(data.data))
            .catch(err => console.log(err));
    }, []);



    function HandleOnchange(e) {
        setProfile(prev => ({...prev, [e.target.name]: e.target.value}));
    }

    const handleUpdate = async() => {

        axios.put('http://localhost:3000/profile', profile)
        .then(console.log("updated"))
        .catch(err => console.log(err))
    }

    const handleUnfollow = async (id) => {
        axios.delete(`http://localhost:3000/followers/${id}`)
        .then(alert("Unfollowed"))
        .then(setUnfollowed(!unfollowed))
        .catch(err => console.log(err))
    }

  return (
    <div className="m-5">
        {profile ? (
        <div>
            <img src={profile.profilePic} alt=" Picture" className="profile_img rounded-circle" />
            <h5>{profile.username}</h5>

            <input type="text" 
            value={profile.username} 
            name="username"
            className="form-control mb-2"
            onChange={HandleOnchange} />

            <input type="text" 
            value={profile.profilePic}
            name="profilePic"
            className="form-control mb-2"
            onChange={HandleOnchange} />

            <button className="btn btn-primary my-2"
            onClick={handleUpdate}>
            Update Profile</button>

        </div>
    ) : (
        <div>Loading... Profile</div>
    )}
    
    {followers.length > 0 ? (

          followers.map(follower => (
            <div key={follower.id} className="d-flex  gap-3 my-2"> 
                    {follower.username}
                    <button className='btn btn-primary ms-auto' 
                    onClick={() => handleUnfollow(follower.id)}>
                        Unfollow
                    </button>
                </div>
               ))       
    ):(
        <div>Loading..</div>
    )}
    </div>
  )
}

export default Profile
















