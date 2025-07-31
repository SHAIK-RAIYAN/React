let c = 1;
function handleClick() {
  console.log(c);
  c++;
}
export default function Button({ content, name }) {
  return (
    <div>
      <button onClick={handleClick}>{content}</button>
    </div>
  );
}
