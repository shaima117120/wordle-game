import { useState, useEffect } from "react";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import { checkGuess } from "./gameLogic";
import "./App.css";

function App() {
  const solutionWord = "APPLE";

  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [results, setResults] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");

  function handleKeyPress(key) {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "BACKSPACE") {
      setCurrentGuess((prev) => prev.slice(0, -1));
    } 
    else if (key === "ENTER") {
      if (currentGuess.length !== 5) return;

      const newResults = checkGuess(currentGuess, solutionWord);

      setPastGuesses((prev) => [...prev, currentGuess]);
      setResults((prev) => [...prev, newResults]);

      if (currentGuess === solutionWord) {
        setGameStatus("WON");
      } 
      else if (pastGuesses.length === 5) {
        setGameStatus("LOST");
      }

      setCurrentGuess("");
    } 
    else if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((prev) => prev + key);
    }
  }

  // Physical keyboard support
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Enter") {
        handleKeyPress("ENTER");
      } 
      else if (event.key === "Backspace") {
        handleKeyPress("BACKSPACE");
      } 
      else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKeyPress(event.key.toUpperCase());
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentGuess, pastGuesses, gameStatus]);

  // Restart game
  function restartGame() {
    setCurrentGuess("");
    setPastGuesses([]);
    setResults([]);
    setGameStatus("IN_PROGRESS");
  }

  // Color status for each on-screen key
  const keyStatuses = {};
  pastGuesses.forEach((word, i) => {
    word.split("").forEach((letter, j) => {
      const status = results[i][j];
      if (status === "correct") {
        keyStatuses[letter] = "correct";
      } else if (status === "present" && keyStatuses[letter] !== "correct") {
        keyStatuses[letter] = "present";
      } else if (!keyStatuses[letter]) {
        keyStatuses[letter] = "absent";
      }
    });
  });

  return (
    <div className="app">
      <h1>WORDLE</h1>

      <GameBoard
        guesses={[...pastGuesses, currentGuess]}
        results={results}
      />

      <Keyboard onKeyPress={handleKeyPress} keyStatuses={keyStatuses} />

      {gameStatus === "WON" && (
        <div className="game-message">
          <h2>You Won!</h2>
          <p>Congratulations! You guessed the word.</p>
          <button onClick={restartGame}>Play Again</button>
        </div>
      )}

      {gameStatus === "LOST" && (
        <div className="game-message">
          <h2>Game Over!</h2>
          <p>The correct word was: {solutionWord}</p>
          <button onClick={restartGame}>Play Again</button>
        </div>
      )}
    </div>
  );
}

export default App;
