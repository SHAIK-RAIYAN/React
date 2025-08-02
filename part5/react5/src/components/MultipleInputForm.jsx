//We use common object for all state variables and a single handler to setState

import { useState } from "react";
export default function MultipleInputForm() {
  let [formData, setFormData] = useState({
    fullName: "",
    username: "",
    password: "",
  });

  let handleInputChange = (event) => {
    let fieldname = event.target.name; //it should be same as state variable name
    let newValue = event.target.value;
    setFormData((currData) => {
      return { ...currData, [fieldname]: newValue };
    });
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    setFormData({
      fullName: "",
      username: "",
      password: "",
    });
  };

  return (
    <form
      action="#"
      style={{ display: "flex", flexDirection: "column" }}
      onSubmit={handleSubmit}>
      <label htmlFor="fullName"> Full-Name : </label>
      <input
        type="text"
        placeholder="Enter full name"
        value={formData.fullName}
        onChange={handleInputChange}
        id="fullName"
        name="fullName" //it should be same as state variable name
      />
      <br />
      <br />
      <label htmlFor="username"> User Name : </label>
      <input
        type="text"
        placeholder="Enter full name"
        value={formData.username}
        onChange={handleInputChange}
        id="username"
        name="username"
      />
      <label htmlFor="password"> Password : </label>
      <br />
      <br />
      <input
        type="text"
        placeholder="Enter full name"
        value={formData.password}
        onChange={handleInputChange}
        id="password"
        name="password"
      />
      <br />
      <br />
      <button>submit</button>
    </form>
  );
}
