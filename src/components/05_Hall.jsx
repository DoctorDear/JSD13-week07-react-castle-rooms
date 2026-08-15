import React from "react";
import Corridor from "./06_Corridor";

function Hall({ question, answer, handleAnswer }) {
  return (
    <div className="w-full bg-teal-400 p-6 rounded-xl flex flex-col items-center shadow-lg">
      <h2 className="text-3xl font-extrabold mb-4 text-white">Hall</h2>
      <Corridor
        question={question}
        answer={answer}
        handleAnswer={handleAnswer}
      />
    </div>
  );
}

export default Hall;
