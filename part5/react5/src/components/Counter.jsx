/* useEffect( function, dependencies(statevariables)-(optional) )
The Effect Hook lets you perform side effects in function components */

import { useState, useEffect } from "react";

export default function Counter() {
  let [countX, setCountX] = useState(0);
  let [countY, setCountY] = useState(0);

  let handleChangeX = () => {
    setCountX((currCount) => currCount + 1);
  };
  let handleChangeY = () => {
    setCountY((currCount) => currCount + 1);
  };

  let sideEffect = () => {
    console.log("Side effect occured");
  };

  useEffect(sideEffect, [countY]); // on the state variable countY, it should trigger the function sideEffect

  return (
    <div>
      <h1>Counter</h1>
      <h2> Count = {countX}</h2>
      <button onClick={handleChangeX}>increase count</button>
      <br />
      <br />
      <h2> Count = {countY}</h2>
      <button onClick={handleChangeY}>increase count</button>
    </div>
  );
}
