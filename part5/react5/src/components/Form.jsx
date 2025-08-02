import { useState } from "react";
export default function Form() {
  let [fullName, setFullName] = useState("");

  function handleChange(e) {
    setFullName(e.target.value);
    console.log(e.target.value);
  }
  return (
    <form action="#">
      <label htmlFor="username"> Full-Name : </label>
      <input
        type="text"
        placeholder="Enter full name"
        value={fullName}
        onChange={handleChange}
        id="username"
      />
      <button>submit</button>
    </form>
  );
}
