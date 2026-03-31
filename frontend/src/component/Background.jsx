import React from "react";
import back1 from "../assets/back1.jpg";
import back2 from "../assets/back2.jpg";
import back3 from "../assets/back3.jpg";
import back4 from "../assets/back4.jpg";

function Background({ heroCount }) {
  const images = [back1, back2, back3, back4];

  return (
    <div className="w-full md:w-1/2 min-w-[320px] h-140 mt-5 md:h-full bg-[#0c2025] flex items-center justify-center">
      <img
        src={images[heroCount]}
        alt={`Background ${heroCount + 1}`}
        className="w-full h-full object-contain transition-opacity duration-700 ease-in-out"
      />
    </div>
  );
}

export default Background;


