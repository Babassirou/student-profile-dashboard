import Skills from "./SkillBadge";
import { useState } from "react";
import App from "./App";

function StudentCard(props){
    const [showBio, setShowBio] = useState(false);
    const [showFavorit, setshowFavorit] = useState(false)

    let skillLevel = "";

        if (props.Skills.length < 3) {
        skillLevel = "Beginner";
        } else if (props.Skills.length <= 5) {
        skillLevel = "Intermediate";
        } else {
        skillLevel = "Advanced";
        }
    const x =
    return(
        <div className="student-card">
            <h1>{props.Name}</h1>
            <p> {skillLevel}</p> 
            <p>{props.Age}</p>
            <p>{props.Course}</p>
            <p>{props.Location}</p>
            <p> {props.favorite}</p>
            <button onClick={() => setShowBio(true)}>Show Bio</button>
            <button onClick={() => setShowBio(false)}>Hide Bio</button>
            {showBio ? <p>{props.Bio}</p> : ""}
            <button onClick={() => setshowFavorit(true)}>⭐ Favorite Student</button>
            <button onClick={() => setshowFavorit(false)}> Remove Favorite </button>
            {showFavorit ? <p>{props.favorite}</p> : ""}
            <Skills skill={props.Skills} />
        </div>
    )
}
export default  StudentCard