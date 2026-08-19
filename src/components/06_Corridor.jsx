import React from "react";
import Gallery from "./07_Gallery";

function Corridor() {
  return (
    <div className="w-full bg-blue-500 p-6 rounded-xl flex flex-col items-center shadow-lg">
      <h2 className="text-3xl font-extrabold mb-4 text-white">Corridor</h2>
      <Gallery />
    </div>
  );
}

export default Corridor;
