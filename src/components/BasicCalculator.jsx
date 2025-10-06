import React, { useState } from "react";

const BasicCalculator = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const calculate = (op) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (isNaN(a) || isNaN(b)) return;

    switch(op) {
      case "+": setResult(a + b); break;
      case "-": setResult(a - b); break;
      case "*": setResult(a * b); break;
      case "/": setResult(b !== 0 ? a / b : "Cannot divide by 0"); break;
      default: break;
    }
  };

  return (
    <div className="bg-white shadow-lg rounded p-4 flex flex-col gap-2">
      <h2 className="font-bold text-lg">Basic Calculator</h2>
      <input 
        type="number" 
        placeholder="Number 1" 
        value={num1} 
        onChange={(e) => setNum1(e.target.value)} 
        className="border p-1 rounded"
      />
      <input 
        type="number" 
        placeholder="Number 2" 
        value={num2} 
        onChange={(e) => setNum2(e.target.value)} 
        className="border p-1 rounded"
      />
      <div className="flex gap-2">
        {["+", "-", "*", "/"].map(op => (
          <button 
            key={op} 
            onClick={() => calculate(op)} 
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
          >
            {op}
          </button>
        ))}
      </div>
      {result !== null && <div className="mt-2 font-semibold">Result: {result}</div>}
    </div>
  );
};

export default BasicCalculator;
