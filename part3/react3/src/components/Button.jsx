function handleClick(event) {
    console.log("Button clicked and i printed event object");
    console.log(event);
}

export default function Button() {
  return (
    <div style={{ margin: "50px" }}>
      <button onClick={handleClick}>Click Me!</button>
    </div>
  );
}
