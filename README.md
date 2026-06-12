**Short explanation of where they used props, state, conditional rendering, and .map().**

An example where props was use in this project is in Studentcard.jsx. Whihc I passed variables like Name, Age, Course, Location, Bio nd skills. These varriable received data through props in the main.jsx.
State is used in Counter.jsx where we sat some condition to increase, decrease and reset setCount through a trigger click. Once the click render, those condition would then take effect. 
We have a couple example on where conditional rendering was used to display messages. Under StudentCard.jsx, we have two button that displays two opposite meesages. {showFavorit ? <p>{props.favorite}</p> : ""}
The conditional rending will allow our code to display one of the message based on whihc condition was met. 
Lastly, we have map() function under App.jsx. Out map function iterate through the Students array and prints out each student cards while listing their skills in an unordered list. the Skills are list inside the Student array. 
