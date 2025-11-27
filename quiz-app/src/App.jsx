import { useState } from "react";
import questions from "./data/Questions";
import Question from "./components/Question";
import "./App.css";

function App() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  function handleAnswer(selected) {
    if (selected === questions[index].answer) {
      setScore(score + 1);
    }

    const next = index + 1;

    if (next < questions.length) {
      setIndex(next);
    } else {
      setShowResult(true);
    }
  }

  function restartQuiz() {
    setIndex(0);
    setScore(0);
    setShowResult(false);
  }

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Quiz App</h1>

      {showResult ? (
        <div>
          <h2>Quiz Finished!</h2>
          <p>Your Score: {score} / {questions.length}</p>
          <button onClick={restartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <Question 
          data={questions[index]} 
          handleAnswer={handleAnswer} 
        />
      )}
    </div>
  );
}

export default App;
