import React, { useState } from "react";

const AgeCalculator = () => {
  const [dob, setDob] = useState("");
  const [age, setAge] = useState(null);

  const calculateAge = () => {
    if (!dob) return;
    const birth = new Date(dob);
    const today = new Date();
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    setAge(`${years} years, ${months} months, ${days} days`);
  };

  return (
    <div className="bg-white shadow-lg rounded p-4 flex flex-col gap-2">
      <h2 className="font-bold text-lg">Age Calculator</h2>
      <input 
        type="date" 
        value={dob} 
        onChange={(e) => setDob(e.target.value)} 
        className="border p-1 rounded"
      />
      <button onClick={calculateAge} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
        Calculate Age
      </button>
      {age && <div className="mt-2 font-semibold">Your Age: {age}</div>}
    </div>
  );
};

export default AgeCalculator;
