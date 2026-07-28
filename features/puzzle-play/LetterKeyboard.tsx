const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

interface LetterKeyboardProps {
  onLetter: (letter: string) => void;
  onBackspace: () => void;
}

export function LetterKeyboard({
  onLetter,
  onBackspace,
}: LetterKeyboardProps) {
  return (
    <div className="letter-keyboard" aria-label="On-screen letter keyboard">
      <div className="keyboard-letters">
        {LETTERS.map((letter) => (
          <button
            type="button"
            key={letter}
            onClick={() => onLetter(letter)}
            aria-label={`Letter ${letter}`}
          >
            {letter}
          </button>
        ))}
        <button
          type="button"
          className="backspace-key"
          onClick={onBackspace}
          aria-label="Delete letter"
        >
          DEL
        </button>
      </div>
    </div>
  );
}
