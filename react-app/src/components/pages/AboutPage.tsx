import { GlitchHeading } from '../GlitchHeading';
import GlitchSlogan from '../GlitchSlogan';
import portraitImage from '../../assets/optimized/Image of me.webp';

function AboutPage() {
  return (
    <section className="inner-page page-shell about-page" id="about">
      <p className="eyebrow"><span className="eyebrow-line" /> <GlitchSlogan messages={[
        'The person behind the pixels',
        'A little method, plenty of curiosity',
        'Good questions. Better kerning.',
        'Thoughtful work, minus the drama',
        'Professional curiosity, neatly organised',
      ]} /></p>
      <div className="about-layout">
        <div>
          <GlitchHeading as="h2" className="page-title">Curious.<br /><span className="serif-word">Detail-obsessed.</span></GlitchHeading>
          <p className="large-copy">
            I’m Sisonke Miya—a Johannesburg-based graphic designer and
            developer who likes a strong typeface, a clear brief, and buttons
            that do what they say. I make distinctive identities and useful
            digital experiences.
          </p>
          <p className="about-ai-copy">
            I share rough ideas early, invite useful feedback, and keep the
            ego out of the room. The goal: a practical system people can
            understand, use, and build on.
          </p>
          <p className="about-ai-copy">
            AI can help me explore options. The judgement, editing, and
            responsibility stay human.
          </p>
          <a className="button button-dark about-cv-link" href={`${import.meta.env.BASE_URL}sisonke-miya-cv.pdf`} download>
            Download CV <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="about-card">
          <img className="about-portrait" src={portraitImage} alt="Portrait of Sisonke Miya" loading="lazy" decoding="async" />
          <p>Sisonke Miya<br /><span>Graphic designer &amp; developer</span></p>
        </div>
      </div>
      <div className="about-details">
        <div>
          <GlitchHeading as="h2">Approach</GlitchHeading>
          <p>First: who is this for, and what should it help them do? Then we find the right mix of design and technology—and one detail people will remember.</p>
        </div>
        <div>
          <GlitchHeading as="h2">What I make</GlitchHeading>
          <ul className="skill-list">
            <li>Visual identity and editorial design <span>Strategy, typography, art direction</span></li>
            <li>Web and mobile products <span>Interface design and development</span></li>
          </ul>
          <p className="about-secondary-services">
            Also happy to get stuck into selected audio, moving-image, and
            application systems projects.
          </p>
        </div>
      </div>
      <section className="about-tools" aria-labelledby="tools-heading">
        <p className="eyebrow"><span className="eyebrow-line" /> Tools in practice</p>
        <GlitchHeading as="h2" id="tools-heading">Tools of the trade.</GlitchHeading>
        <ul className="tool-list">
          <li><span>Affinity</span><span>Layout and graphic design</span></li>
          <li><span>Figma</span><span>Interface design and prototyping</span></li>
          <li><span>React + TypeScript</span><span>Reusable digital interfaces</span></li>
          <li><span>HTML + CSS + JavaScript</span><span>Responsive front-end development</span></li>
          <li><span>React Native + Expo</span><span>Cross-platform mobile apps</span></li>
          <li><span>Node.js + Express</span><span>Application routes and APIs</span></li>
          <li><span>MongoDB</span><span>Document database workflows</span></li>
          <li><span>Git + GitHub</span><span>Version control and collaboration</span></li>
        </ul>
      </section>
    </section>
  );
}

export default AboutPage;
