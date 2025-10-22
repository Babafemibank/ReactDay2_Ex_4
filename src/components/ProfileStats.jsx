import React from 'react'
import '../index.css'
const ProfileStats = ({project, followers,following}) => {
  return (
    <div className='project'>
      <h3>Projects: {project}</h3>
      <h3>Followers: {followers}</h3>
      <h3>Following: {following}</h3>
    </div>
  )
}

export default ProfileStats
