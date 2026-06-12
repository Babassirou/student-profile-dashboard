import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import StudentCard from './StudentCard'
import ActionButton from './Counter'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <StudentCard Name="Bassirou Diakhoumpa" Age="28" Course="Computer Science" Location="New York" Bio="A passionate learner." Skills = "JavaScript, React, Node.js, C#. Azure" favorite = "Favorite Student" />
    <ActionButton />
    <StudentCard Name="Cheikh Diallo" Age="23" Course="Electrical Engineering" Location="Dakar" Bio="A curious living." Skills="Mechanical Engineering, C++, Python, C#. CUDA" favorite = "Favorite Student"/>
    <ActionButton />
    <StudentCard Name="Awa Sow" Age="25" Course="Business Administration" Location=" Dakar" Bio="A driven professional." Skills="Leadership, Communication, Project Management, C#. Azure" favorite = "Favorite Student"/>
    <ActionButton />
  </StrictMode>,
)
