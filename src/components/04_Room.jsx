import React from "react";
import Hall from "./05_Hall";

function Room() {
  return (
    <div className="w-full bg-green-500 p-6 rounded-xl flex flex-col items-center shadow-lg">
      <h2 className="text-3xl font-extrabold mb-4 text-white">Room</h2>
      <Hall />
    </div>
  );
}

export default Room;
