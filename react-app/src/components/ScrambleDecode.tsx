import { useEffect, useState } from 'react';

type ScrambleDecodeProps = {
  text: string;
};

const scrambleCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789{}[]<>/\\';

function ScrambleDecode({ text }: ScrambleDecodeProps) {
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayText(text);
      return undefined;
    }

    let revealedCharacters = 0;
    setDisplayText(
      Array.from(text, (character) => (
        character === '.'
          ? character
          : scrambleCharacters[Math.floor(Math.random() * scrambleCharacters.length)]
      )).join(''),
    );
    const interval = window.setInterval(() => {
      revealedCharacters = Math.min(revealedCharacters + 2, text.length);
      setDisplayText(
        Array.from(text, (character, index) => {
          if (character === '.' || index < revealedCharacters) return character;
          return scrambleCharacters[Math.floor(Math.random() * scrambleCharacters.length)];
        }).join(''),
      );

      if (revealedCharacters === text.length) window.clearInterval(interval);
    }, 45);

    return () => window.clearInterval(interval);
  }, [text]);

  return (
    <span aria-hidden="true">
      <span className="scramble-output" aria-hidden="true">
        {Array.from(displayText, (character, index) => (
          character === '.'
            ? <span className="scramble-dot" key={index}>{character}</span>
            : character
        ))}
      </span>
    </span>
  );
}

export default ScrambleDecode;
