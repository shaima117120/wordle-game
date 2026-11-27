
export function checkGuess(guess, answer) {
  let result = [];

  for (let i = 0; i < 5; i++) {
    if (guess[i] === answer[i]) {
      result.push("correct");
    } else if (answer.includes(guess[i])) {
      result.push("present");
    } else {
      result.push("absent");
    }
  }

  return result;
}