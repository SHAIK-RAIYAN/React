import { use, useState } from "react";

export default function Counter() {
    // let arr = useState(0);
    // console.log(arr);
    let [count, setCount] = useState(0);

    function increaseCount() {
      setCount(count + 1); //this detects the changes in the variable or value and rerenders the code
      // (when value is changed its address is also changed, it detects the change oin address)
      console.log(count);
    }
  return (
    <div style={{ margin: "50px" }}>
      <h3>count : {count}</h3>
      <button onClick={increaseCount}>Increase count</button>
    </div>
  );
}
