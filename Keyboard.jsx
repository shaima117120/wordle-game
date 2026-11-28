function Keyboard({ onKeyPress, keyStatuses = {} }) {
  const rows = [
    "QWERTYUIOP",
    "ASDFGHJKL",
    "ZXCVBNM"
  ];

  return (
    <div className="keyboard">
      {rows.map((row, index) => (
        <div className="keyboard-row" key={index}>
          {row.split("").map((letter) => (
            <button
              key={letter}
              className={keyStatuses[letter] || ""}
              onClick={() => onKeyPress(letter)}
            >
              {letter}
            </button>
          ))}
        </div>
      ))}

      <button onClick={() => onKeyPress("ENTER")}>
        ENTER
      </button>

      <button onClick={() => onKeyPress("BACKSPACE")}>
        ⌫
      </button>
    </div>
  );
}

export default Keyboard;
