import { useState } from 'react';
import ArrowIcon from '../ArrowIcon';
import { GlitchHeading } from '../GlitchHeading';

const projects = ['a neighbourhood café', 'a tiny culture festival', 'a clever new app', 'a very ambitious bookshop', 'a community art space'];
const audiences = ['curious first-timers', 'people with very full calendars', 'people who are hard to impress', 'locals who know all the shortcuts'];
const moods = ['warm and a little unexpected', 'bold enough to be remembered', 'calm, clear, and quietly confident', 'like a Sunday with absolutely no emails'];
const constraints = ['a hint of mischief', 'no extra apps', 'a very small screen', 'one fewer colour than expected'];
const firstMoves = [
  'Start with one confident typeface and let it do some heavy lifting.',
  'Find the small detail people will want to point out to a friend.',
  'Make the most useful action the easiest thing to find.',
  'Give the visual system one rule worth breaking (occasionally).',
];

type CreativeDirection = {
  prompt: string;
  firstMove: string;
};

function buildPrompt(project: string, audience: string, mood: string, constraint: string) {
  return `Make a visual direction for ${project}, designed for ${audience}. Aim for something ${mood}; add this plot twist: ${constraint}.`;
}

function BriefPlayground() {
  const [project, setProject] = useState(projects[0]);
  const [audience, setAudience] = useState(audiences[0]);
  const [mood, setMood] = useState(moods[0]);
  const [twist, setTwist] = useState(constraints[0]);
  const [creativeDirection, setCreativeDirection] = useState<CreativeDirection | null>(null);
  const [copyStatus, setCopyStatus] = useState('');

  function createDirection() {
    setCreativeDirection({
      prompt: buildPrompt(project, audience, mood, twist),
      firstMove: firstMoves[Math.floor(Math.random() * firstMoves.length)],
    });
    setCopyStatus('');
  }

  function surpriseMe() {
    const surpriseProject = projects[Math.floor(Math.random() * projects.length)];
    const surpriseAudience = audiences[Math.floor(Math.random() * audiences.length)];
    const surpriseMood = moods[Math.floor(Math.random() * moods.length)];
    const surpriseConstraint = constraints[Math.floor(Math.random() * constraints.length)];
    setProject(surpriseProject);
    setAudience(surpriseAudience);
    setMood(surpriseMood);
    setTwist(surpriseConstraint);
    setCreativeDirection({
      prompt: buildPrompt(surpriseProject, surpriseAudience, surpriseMood, surpriseConstraint),
      firstMove: firstMoves[Math.floor(Math.random() * firstMoves.length)],
    });
    setCopyStatus('');
  }

  async function copyDirection() {
    if (!creativeDirection) return;
    try {
      await navigator.clipboard.writeText(`${creativeDirection.prompt}\nFirst move: ${creativeDirection.firstMove}`);
      setCopyStatus('Copied. Your notes app feels seen.');
    } catch {
      setCopyStatus('Could not copy automatically. You can select the direction and copy it manually.');
    }
  }

  return (
    <section className="brief-playground page-shell" aria-labelledby="brief-playground-heading">
      <p className="eyebrow"><span className="eyebrow-line" /> A creative side quest (surprisingly useful)</p>
      <div className="brief-playground-content">
        <div className="brief-builder-intro">
          <GlitchHeading as="h2" id="brief-playground-heading">Build a<br /><span className="serif-word">better brief.</span></GlitchHeading>
          <p className="brief-prompt">Pick a project, choose a mood, add one slightly unreasonable constraint. Voilà: a brief with a pulse.</p>
          <p className="brief-counter"><span>01</span> Pick the ingredients <span>02</span> Get a direction <span>03</span> Claim you planned it all along</p>
        </div>
        <form
          className="brief-builder"
          onSubmit={(event) => {
            event.preventDefault();
            createDirection();
          }}
        >
          <label>
            What are we making?
            <select value={project} onChange={(event) => setProject(event.target.value)}>
              {projects.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label>
            Who is it for?
            <select value={audience} onChange={(event) => setAudience(event.target.value)}>
              {audiences.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label>
            What should it feel like?
            <select value={mood} onChange={(event) => setMood(event.target.value)}>
              {moods.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label>
            Add a plot twist
            <select value={twist} onChange={(event) => setTwist(event.target.value)}>
              {constraints.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <button className="button button-dark brief-shuffle" type="submit">
            Mix up my brief <span aria-hidden="true">↗</span>
          </button>
          <button className="brief-surprise" type="button" onClick={surpriseMe}>
            Surprise me with everything <span aria-hidden="true">↻</span>
          </button>
        </form>
      </div>
      {creativeDirection && (
        <div className="brief-result" aria-live="polite">
          <p className="brief-result-label"><span className="eyebrow-line" /> A suspiciously good starting point</p>
          <p className="brief-generated-direction">{creativeDirection.prompt}</p>
          <p className="brief-first-move"><strong>First move:</strong> {creativeDirection.firstMove}</p>
          <div className="brief-result-actions">
            <button className="text-link brief-copy" type="button" onClick={copyDirection}>
              Copy this direction <span aria-hidden="true">↗</span>
            </button>
            <a className="text-link" href="#contact">Turn it into a real brief <ArrowIcon /></a>
            <span className="brief-copy-status" role="status">{copyStatus}</span>
          </div>
        </div>
      )}
    </section>
  );
}

export default BriefPlayground;
