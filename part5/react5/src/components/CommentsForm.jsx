import { useState } from "react";

export default function CommentsForm() {
  let [formData, setFormData] = useState({
    username: "",
    remarks: "",
    rating: 5,
  });

  let handleInputChange = (event) => {
    setFormData((currData) => {
      return { ...currData, [event.target.name]: event.target.value };
    });
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    setFormData({
      username: "",
      remarks: "",
      rating: 5,
    });
  };

  return (
    <div>
      <h2>Comments</h2>
      <form
        action="#"
        style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
        onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Username : </label>
          <input
            type="text"
            placeholder="username"
            id="username"
            value={formData.username}
            onChange={handleInputChange}
            name="username"
          />
        </div>
        <div>
          <label htmlFor="rating">Rating : </label>
          <input
            type="number"
            id="rating"
            min={1}
            max={5}
            placeholder="Rating"
            value={formData.rating}
            onChange={handleInputChange}
            name="rating"
          />
        </div>
        <div>
          <label htmlFor="remarks">Comment : </label>
          <textarea
            placeholder="Remarks"
            id="remarks"
            value={formData.remarks}
            onChange={handleInputChange}
            name="remarks"></textarea>
        </div>
        <button>submit</button>
      </form>
    </div>
  );
}
