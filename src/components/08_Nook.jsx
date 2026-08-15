import React from "react";
import SecretRoom from "./09_SecretRoom";

function Nook({ question, answer, handleAnswer }) {
  return (
    <div className="w-full bg-purple-600 p-6 rounded-xl flex flex-col items-center shadow-lg">
      <h2 className="text-3xl font-extrabold mb-4 text-white">Nook</h2>
      <SecretRoom
        question={question}
        answer={answer}
        handleAnswer={handleAnswer}
      />
    </div>
  );
}

export default Nook;
