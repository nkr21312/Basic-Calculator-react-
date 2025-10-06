import React from "react";
import Navbar from "./components/Navbar";
import BasicCalculator from "./components/BasicCalculator";
import AgeCalculator from "./components/AgeCalculator";
import DateTimeCalculator from "./components/DateTimeCalculator";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <Navbar />
      <div className="p-4 grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <BasicCalculator />
        <AgeCalculator />
        <DateTimeCalculator />
      </div>
    </div>
  );
}

export default App;
