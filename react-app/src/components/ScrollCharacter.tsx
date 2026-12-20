import { forwardRef, useState } from 'react';

const notes = [
  'Sisonke Miya is a Johannesburg-based designer and developer, available worldwide.',
  'The practice spans visual identity, editorial design, and digital products.',
  'Projects start with useful questions about the audience and the goal.',
  'AI supports research and exploration; the creative judgment stays human.',
  'The aim is to make each detail useful, clear, and a little unexpected.',
];

const ScrollCharacter = forwardRef<HTMLDivElement>(function ScrollCharacter(_, ref) {
  const [noteIndex, setNoteIndex] = useState(0);

  function showNextNote() {
    setNoteIndex((currentIndex) => (currentIndex + 1) % notes.length);
  }

  return (
    <div className="scroll-character is-active has-open-note" ref={ref}>
      <button
        className="scroll-character-trigger"
        type="button"
        aria-label="Show the next creator note"
        onClick={showNextNote}
      >
        <span className="scroll-character-model" aria-hidden="true">
          <span className="scroll-character-antenna" />
          <span className="scroll-character-head">
            <span className="scroll-character-eyes" />
            <span className="scroll-character-mouth" />
          </span>
          <span className="scroll-character-neck" />
          <span className="scroll-character-arm scroll-character-arm-left" />
          <span className="scroll-character-body">
            <span className="scroll-character-panel"><i /></span>
          </span>
          <span className="scroll-character-arm scroll-character-arm-right" />
          <span className="scroll-character-leg scroll-character-leg-left" />
          <span className="scroll-character-leg scroll-character-leg-right" />
          <span className="scroll-character-foot scroll-character-foot-left" />
          <span className="scroll-character-foot scroll-character-foot-right" />
        </span>
        <span className="scroll-character-label" aria-hidden="true">more creator notes</span>
      </button>
      <span className="scroll-character-note" role="status">
        <span className="scroll-character-note-label">A little about the maker / {String(noteIndex + 1).padStart(2, '0')}</span>
        {notes[noteIndex]}
      </span>
    </div>
  );
});

export default ScrollCharacter;
