import { useState } from 'react'
import ProfileCard from './components/ProfileCard'
import ProfileHeader
 from './components/ProfileHeader'
import ProfileStats from './components/ProfileStats'
import SkillBadge from './components/SkillBadge'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
     <ProfileHeader name="John Doe" avatar="https://i.pinimg.com/736x/04/cd/a1/04cda19faebc0556bb89d2606e7983ea.jpg" title="ML Engineer at PublicaAI"/>
   <ProfileStats project={45} followers="1.5k" following="130"/>
   <SkillBadge skill="React" level="Beginner"/>
   <SkillBadge skill="CSS" level="Intermediate"/>
   <SkillBadge skill="HTML" level="Expert"/>
   </div>

    </>
  )
}

export default App
