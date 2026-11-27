import Row from "./row";

function GameBoard({ guesses, results }) {
  return (
    <div className="game-board">
      {Array.from({ length: 6 }).map((_, index) => (
        <Row
          key={index}
          guess={guesses[index] || ""}
          result={results[index]}
        />
      ))}
    </div>
  );
}

export default GameBoard;