import React, { useContext } from "react";
import Castle from "./components/01_Castle";
import { MessageContext } from "./context/MessageContext";

const App = () => {
  // declare React's a state variable
  const { question, answer, handleQuestion } = useContext(MessageContext);
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6 font-sans">
      <p className="mb-2 text-purple-300">
        Message for Secret Room:
        <span className="text-yellow-300">
          {question ? `✅ ${question}` : "⏳ Waiting for a message..."}
        </span>
      </p>
      <textarea
        value={question}
        onChange={handleQuestion}
        placeholder="Type your message here"
        className="p-2 text-black bg-white rounded mb-2 w-64"
      />
      <p className="mb-2 text-green-300">
        Reply from Secret Room:
        <span className="text-yellow-300">
          {answer ? `✅ ${answer}` : "⏳ Waiting for a message..."}
        </span>
      </p>

      <Castle />
    </div>
  );
};

export default App;
