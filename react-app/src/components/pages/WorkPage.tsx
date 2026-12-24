import { GlitchHeading } from '../GlitchHeading';
import GlitchSlogan from '../GlitchSlogan';
import ProjectGrid from '../ProjectGrid';

function WorkPage() {
  return (
    <section className="inner-page page-shell work-page" id="work">
      <p className="eyebrow"><span className="eyebrow-line" /> <GlitchSlogan messages={['Work, not just screenshots · 2022—2026', 'A few good projects · 2022—2026', 'Proof that curiosity pays']} /></p>
      <div className="work-heading">
        <GlitchHeading as="h2" className="page-title">The good<br /><span className="serif-word">stuff.</span></GlitchHeading>
        <p>Identities with a point of view, images with a little plot, and digital experiences that know where the buttons go.</p>
      </div>
      <p className="work-introduction">
        Take a look around: type, images, motion, and websites. Tap a visual
        to peek behind the curtain, or follow a live link to see a project out
        in the wild.
      </p>
      <ProjectGrid />
      <div className="work-closing-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> Got a good what-if?</p>
        <p>
          Big launch, tiny asset, or an idea scribbled on the back of a
          receipt? Start with who it is for, what it needs to do, and when it
          needs to be out in the world.
        </p>
      </div>
    </section>
  );
}

export default WorkPage;
