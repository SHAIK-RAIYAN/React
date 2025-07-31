import "./StudentCard.css";
export default function Student({ name, age = 15, abilities }) {
  let adult = age >= 18;
  let list = abilities.map((ability) => <li>{ability}</li>);
  let styles = { backgroundColor: "pink", color:"black" };
  return (
    <div className="studentcard" style = {!adult ? styles : null} >
      <h1>Student Id Card</h1>
      <div>
        <h2>Name : {name}</h2>
        <h3>Age : {age}</h3>
        <p>{list}</p>
        <p>Can he vote : {adult ? "can vote" : "can't vote"}</p>
        {!adult ? <p>Price : 2500</p> : null}
        {adult && <p>Not for sale</p>}
      </div>
    </div>
  );
}
