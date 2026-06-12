import { useState } from "react";
function App(props) {
const students = [ { id: 1, name: "Ada Johnson", age: 21, course: "React Development", location: "Lagos, Nigeria", bio: "I am learning frontend development.", skills: ["HTML", "CSS", "JavaScript", "React"], }, 
                    { id: 2, name: "Tunde Bello", age: 24, course: "Backend Development", location: "Abuja, Nigeria", bio: "I enjoy building APIs and working with databases.", skills: ["Node.js", "Express", "PostgreSQL"], },
                    { id: 3, name: "Mary Okafor", age: 19, course: "UI/UX and Frontend", location: "Port Harcourt, Nigeria",
                    bio: "I love designing and building beautiful user interfaces.", skills: ["Figma", "HTML", "CSS", "React", "Tailwind", "JavaScript"], }, ];

        
  return (
    <>
      {students.map((student) => (
        <div key={student.id}>
          <h2>{student.name}</h2>
          <p>Course: {student.course}</p>
          <p>Age: {student.age}</p>
          <p>location: {student.location}</p>
          <p>bio: {student.bio}</p>
          <ul className="List">
            {student.skills.map((skill) => (
              <li key={skill}> {skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export default App;
