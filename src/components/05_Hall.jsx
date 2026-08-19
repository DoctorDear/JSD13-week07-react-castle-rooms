import React from "react";
import Corridor from "./06_Corridor";

function Hall() {
  return (
    <div className="w-full bg-teal-400 p-6 rounded-xl flex flex-col items-center shadow-lg">
      <h2 className="text-3xl font-extrabold mb-4 text-white">Hall</h2>
      <Corridor />
    </div>
  );
}

export default Hall;
