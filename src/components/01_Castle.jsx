import React from "react";
import Tower from "./02_Tower";

function Castle({ question, answer, handleAnswer }) {
  console.log(question);
  console.log();

  return (
    <div className="w-full max-w-3xl bg-red-600 p-6 rounded-xl flex flex-col items-center shadow-lg">
      <h2 className="text-3xl font-extrabold mb-4 text-white">Castle</h2>

      {/* <Tower /> */}
      <Tower question={question} answer={answer} handleAnswer={handleAnswer} />
    </div>
  );
}

export default Castle;
