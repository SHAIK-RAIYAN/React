import { useState } from "react";
export default function ColorBoard() {
  //object variable for state
  let [moves, setMoves] = useState({ red: 0, green: 0, blue: 0, yellow: 0 });
  let updateblue = () => {
    moves.blue += 1;
    console.log(`blue moves = ${moves.blue}`);
    // setMoves(moves);  //-here when we send the moves object then in object when changes are made for particular key then the object address is not changed (same in arrays too)
    // so useState doesnt detects any changes, so it doesn't rerenders the code
    setMoves({ ...moves }); //here we  are ...moves - spreading the object and creating new object with made changes
    //so it detects the change in address of the object and rerenders the code
  };
  let updatered = () => {
    setMoves((prevMoves) => { //taking oldmoves object
      return { ...prevMoves, red: prevMoves.red + 1 }; //creating a copy and updating it and returning it
    });
  };
  let updategreen = () => {
    setMoves((prevMoves) => {
      return { ...prevMoves, green: prevMoves.green + 1 };
    });
  };
  let updateyellow = () => {
    setMoves((prevMoves) => {
      return { ...prevMoves, yellow: prevMoves.yellow + 1 };
    });
  };
  return (
    <div>
      <h2>Color-Board</h2>
      <div>
        <p>Red moves : {moves.red}</p>
        <button style={{ backgroundColor: "red" }} onClick={updatered}>
          +1
        </button>
      </div>
      <div>
        <p>Green moves : {moves.green}</p>
        <button style={{ backgroundColor: "green" }} onClick={updategreen}>
          +1
        </button>
      </div>
      <div>
        <p>Blue moves : {moves.blue}</p>
        <button style={{ backgroundColor: "blue" }} onClick={updateblue}>
          +1
        </button>
      </div>
      <div>
        <p>Yellow moves : {moves.yellow}</p>
        <button
          style={{ backgroundColor: "yellow", color: "black" }}
          onClick={updateyellow}>
          +1
        </button>
      </div>
    </div>
  );
}
