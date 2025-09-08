export const calculate = async (num1, num2, operator) => {
    try {
        const response = await fetch("http://127.0.0.1:8000/calculate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                lflt_num1: parseFloat(num1),
                lflt_num2: parseFloat(num2),
                lstr_operator: operator
            })
        });

        if (!response.ok) {
            const err = await response.json();
            throw new Error(err.detail || "Something went wrong");
        }

        const data = await response.json();
        return data.result;

    } catch (error) {
        console.error("Calculator Error:", error.message);
        throw error;
    }
};
