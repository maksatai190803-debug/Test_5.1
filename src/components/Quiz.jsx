import { useState } from "react";

function Quiz({ question, answers, correctAnswer }) {
    const [result, setResult] = useState("");

    const checkAnswer = (answer) => {
        if (answer === correctAnswer) {
        setResult("ПРАВИЛЬНО!");
        }
    };

    return (
        <div style={{ padding: "40px" }}>
        <h2>{question}</h2>
        
        {answers.map((answer, index) => (
            <button key={index} onClick={() => checkAnswer(answer)}>
            {answer}
            </button>
        ))}

        {result && <h3>{result}</h3>}
        </div>
    );
}

export default Quiz;
