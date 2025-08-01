 function handleFormSubmit(e) {
  e.preventDefault();
  console.log(
    "Form was submitted and in function and e.preventDefault(); was used to stop page refreshing"
  );
}

export default function Form() {
    return (
      <div style={{ margin: "50px" }}>
        <form action="#" onSubmit={handleFormSubmit}>
          <input type="text" placeholder="Type anything and submit" />
          <button>Form submit</button>
        </form>
      </div>
    );
}