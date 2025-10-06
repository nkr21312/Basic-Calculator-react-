import React, { useState } from "react";

const DateTimeCalculator = () => {
  const [date1, setDate1] = useState("");
  const [date2, setDate2] = useState("");
  const [diff, setDiff] = useState(null);

  const calculateDiff = () => {
    if (!date1 || !date2) return;
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2 - d1);
    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    setDiff(`${days} day(s)`);
  };

  return (
    <div className="bg-white shadow-lg rounded p-4 flex flex-col gap-2">
      <h2 className="font-bold text-lg">Date Difference Calculator</h2>
      <input type="date" value={date1} onChange={e => setDate1(e.target.value)} className="border p-1 rounded" />
      <input type="date" value={date2} onChange={e => setDate2(e.target.value)} className="border p-1 rounded" />
      <button onClick={calculateDiff} className="bg-purple-500 text-white px-3 py-1 rounded hover:bg-purple-600">
        Calculate Difference
      </button>
      {diff && <div className="mt-2 font-semibold">Difference: {diff}</div>}
    </div>
  );
};

export default DateTimeCalculator;
