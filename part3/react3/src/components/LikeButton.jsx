import { useState } from "react";

export default function LikeButton() {
  let [isLiked, setisLiked] = useState(false);

  function toggleLike() {
    setisLiked(!isLiked);
    console.log(isLiked);
  }

  return (
    <div>
      <button style={{ backgroundColor: "black" }} onClick={toggleLike}>
        {!isLiked ? (
          <i className="fa-regular fa-heart"></i>
        ) : (
          <i className="fa-solid fa-heart" style={{color:"red"}}></i>
        )}
      </button>
    </div>
  );
}
