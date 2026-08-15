import React from "react";
import Nook from "./08_Nook";

function Gallery({ question, answer, handleAnswer }) {
  return (
    <div className="w-full bg-indigo-600 p-6 rounded-xl flex flex-col items-center shadow-lg">
      <h2 className="text-3xl font-extrabold mb-4 text-white">Gallery</h2>
      <Nook question={question} answer={answer} handleAnswer={handleAnswer} />
    </div>
  );
}

export default Gallery;
