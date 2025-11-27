export default function Question({ data, handleAnswer }) {
  return (
    <div className="question-card">
      <h2>{data.question}</h2>

      <div className="options">
        {data.options.map((opt, index) => (
          <button 
            key={index}
            onClick={() => handleAnswer(index)}
            className="option-btn"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
