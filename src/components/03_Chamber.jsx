import React from "react";
import Room from "./04_Room";

function Chamber({ question, answer, handleAnswer }) {
  return (
    <div className="w-full bg-yellow-500 p-6 rounded-xl flex flex-col items-center shadow-lg">
      <h2 className="text-3xl font-extrabold mb-4 text-white">Chamber</h2>
      <Room question={question} answer={answer} handleAnswer={handleAnswer} />
    </div>
  );
}

export default Chamber;
