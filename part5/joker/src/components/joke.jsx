import { useEffect, useState } from "react";
export default function Joke() {
  const url = "https://official-joke-api.appspot.com/random_joke";

  let [joke, setJoke] = useState({});

  let getResponse = async () => {
    let response = await fetch(url);
    let joke = await response.json();

    console.log(joke);
    setJoke((prevRes) => joke);
  };

  //   show joke when page loads
  // it will run once the page loads first time
  useEffect(() => {
    getResponse(); // add the func oin arrow func & give empty dependency
  }, []);

  return (
    <div>
      <h1>JOKE LOL !!!</h1>
      <h3>{joke.setup}</h3>
      <p>{joke.punchline}</p>
      <button onClick={getResponse}>Get Joke!</button>
    </div>
  );
}
