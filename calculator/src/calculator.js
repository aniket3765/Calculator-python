import React, { useState } from "react";
import { calculate } from "./api";

export default function Calculator() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [operator, setOperator] = useState("");
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    const handleCalculate = async () => {
        setError("");
        setResult(null);

        try {
            const response = await calculate(num1, num2, operator)
            setResult(response);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            height: "100vh", 
        }}>
        <div id="calculator"
                style={{
                    padding: "20px",
                    textAlign: "center",
                }}
        >
            <h2>Calculator</h2>

            <input
                type="number"
                placeholder="Enter first number"
                value={num1}
                onChange={(e) => setNum1(e.target.value)}
                style={{ margin: "5px", padding: "5px", width:'100px' }}
            />

            <input
                type="text"
                value={operator}
                onChange={(e) => {
                    const value = e.target.value.trim();
                    if (["+", "-", "*", "/"].includes(value) || value === "") {
                        setOperator(value);
                    }
                }}
                style={{ margin: "5px", padding: "5px", width: '20px' }}
                maxLength={1}
            />

            <input
                type="number"
                placeholder="Enter second number"
                value={num2}
                onChange={(e) => setNum2(e.target.value)}
                style={{ margin: "5px", padding: "5px", width: '100px' }}
            />

            <button onClick={handleCalculate} style={{ margin: "5px", padding: "5px" }}>
                =
            </button>

            {result !== null && <h3>Result: {result}</h3>}
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
        </div>
    );
}
