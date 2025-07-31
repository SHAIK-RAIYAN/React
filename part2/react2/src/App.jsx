import "./App.css";
import Button  from "./components/Button.jsx";
import Student from "./components/StudentCard.jsx";


function App() {
  let abilities = ["walking", "drinking", "eating", "sleeping"];
  return (
    <>
      <h1>Hi,{ name}</h1>
      <Student name="Shaik Raiyan" age={20} abilities={abilities} />
      <Button content="Click if u r Raiyan" name="Shaik Raiyan" />
      <Student name="Budda" abilities={abilities} />
      <Button content="Click if u r Lokesh" name="Budda" />
      <Student name="Bhardwaj" age={23} abilities={abilities} />
      <Button content="Click if u r Bhardwaj" name="Bhardwaj" />
    </>
  );
}

export default App;
