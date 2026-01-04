import React, { useState, useEffect } from "react";
import questions from "../data/questions";
import "./Quiz.css";





function Quiz() {
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);

  


  const currentQuestion = questions[currentQuestionIndex];

  const handleNext = () => {
  if (selectedOption === currentQuestion.correctAnswer) {
    setScore(prevScore => prevScore + 1);
  }

  if (currentQuestionIndex < questions.length - 1) {
    setCurrentQuestionIndex(currentQuestionIndex + 1);
    setSelectedOption("");
    setTimeLeft(10);
  } else {
    setShowResult(true);
  }
};



const handleRestart = () => {
  setCurrentQuestionIndex(0);
  setSelectedOption("");
  setScore(0);
  setShowResult(false);


};

  useEffect(() => {
  if (showResult) return;

  if (timeLeft === 0) {
    handleNext();
    return;
  }

  const timer = setInterval(() => {
    setTimeLeft(prevTime => prevTime - 1);
  }, 1000);

  return () => clearInterval(timer);
}, [timeLeft, showResult]);


return (
  <div className="quiz-container">
    {showResult ? (
      <div className="result">
        <h2>Quiz Completed 🎉</h2>
        <p>
          Your Score: {score} / {questions.length}
        </p>
        <button className="restart-btn" onClick={handleRestart}>
          Restart Quiz
        </button>
      </div>
    ) : (
      <div>
        <div className="quiz-info">
          <span>Score: {score}</span>
          <span>⏱ {timeLeft}s</span>
        </div>

        <h2>{currentQuestion.question}</h2>

        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            className={`option-btn ${
              selectedOption === option ? "selected" : ""
            }`}
            onClick={() => setSelectedOption(option)}
          >
            {option}
          </button>
        ))}

        <button
          className="next-btn"
          onClick={handleNext}
          disabled={!selectedOption}
        >
          Next
        </button>
      </div>
    )}
  </div>
);

}

export default Quiz;
