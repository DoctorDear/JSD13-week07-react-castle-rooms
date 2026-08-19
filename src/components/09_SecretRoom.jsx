import React, { useContext } from "react";
import { MessageContext } from "../context/MessageContext";

function SecretRoom() {
  const { question, answer, handleAnswer } = useContext(MessageContext);
  return (
    <div className="w-full bg-slate-800 p-6 rounded-xl flex flex-col items-center border border-slate-700">
      <h2 className="text-3xl font-extrabold mb-4 text-white">SecretRoom</h2>
      <p className="mb-2 text-purple-300">
        Message for Secret Room:
        <span className="text-yellow-300">
          {question ? `✅ ${question}` : "⏳ Waiting for a message..."}
        </span>
      </p>
      <textarea
        value={answer}
        onChange={handleAnswer}
        placeholder="Type your message here"
        className="p-2 text-black bg-white rounded mb-2 w-64"
      />
      <p className="mb-2 text-green-300">
        Reply from Secret Room:
        <span className="text-yellow-300">
          {answer ? `✅ ${answer}` : "⏳ Waiting for a message..."}
        </span>
      </p>
    </div>
  );
}

export default SecretRoom;
