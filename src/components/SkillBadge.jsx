import React from 'react'
import '../index.css'
const SkillBadge = ({skill,level}) => {
    
  return (
    <>
    <h4 className={level}>{skill}:{level}</h4>
    </>
  )
}

export default SkillBadge
