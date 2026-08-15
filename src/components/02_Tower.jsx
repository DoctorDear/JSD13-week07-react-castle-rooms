import React from "react";
import Chamber from "./03_Chamber";

function Tower({ question, answer, handleAnswer }) {
  console.log({ question });
  return (
    <div className="w-full bg-orange-500 p-6 rounded-xl flex flex-col items-center shadow-lg">
      <h2 className="text-3xl font-extrabold mb-4 text-white">Tower</h2>

      <Chamber
        question={question}
        answer={answer}
        handleAnswer={handleAnswer}
      />
    </div>
  );
}

export default Tower;
