import React from 'react'
import '../index.css'
const ProfileHeader = ({name,title,avatar}) => {
  return (
    <div className='container'>
     <img src={avatar} alt={name} />
     <div>
     <p>{name}</p>
     <p>{title}</p>
     </div>
     
    </div>
  )
}

export default ProfileHeader
