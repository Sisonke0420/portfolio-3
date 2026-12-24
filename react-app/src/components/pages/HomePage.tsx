import ArrowIcon from '../ArrowIcon';
import { GlitchHeading } from '../GlitchHeading';
import GlitchSlogan from '../GlitchSlogan';
import heroProjectImage from '../../assets/optimized/geometric-instagram-453-portrait-1080x1350.webp';

function HomePage() {
  return (
    <div className="home-page" id="home">
      <section className="hero page-shell">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Designer, developer &amp; detail detective</p>
          <GlitchHeading as="h1">
            Good ideas,<br />
            <span className="accent-word">made useful</span><span className="accent-period">.</span>
          </GlitchHeading>
          <p className="hero-description">
            I turn big ideas (and the occasional very vague brief) into visual
            identities and digital experiences with personality. Clear
            thinking, considered type, careful code—nothing just there to look
            pretty.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">
              See the good stuff <ArrowIcon />
            </a>
            <a className="text-link" href="#about">Who's behind the pixels?</a>
          </div>
          <div className="hero-note">
            <span>Johannesburg based<br />World-ready</span>
          </div>
          <GlitchSlogan
            className="hero-microcopy"
            messages={[
              'Good ideas welcome. Vague briefs can be rescued.',
              'Currently making the internet slightly tidier.',
              'Johannesburg based. Mentally rearranging type.',
              'Clear thinking, then a little bit of nerve.',
              'Good type. Useful buttons. Everyone wins.',
              'Less filler. More feeling. Better kerning.',
              'Thoughtful work for people doing good things.',
              'Available worldwide (yes, even your time zone).',
            ]}
            interval={7000}
          />
        </div>
        <figure className="hero-artwork">
          <img
            className="hero-artwork-image"
            src={heroProjectImage}
            alt="Grayscale portrait layered with glitch textures and geometric interface graphics"
            loading="eager"
            decoding="async"
          />
          <div className="hero-artwork-topline" aria-hidden="true">
            <span>A portrait, with plot / 01</span>
            <span>SM<span className="wordmark-dot">.</span></span>
          </div>
          <figcaption className="hero-artwork-caption">
            <span className="hero-artwork-number">01</span>
            <span className="hero-artwork-title">
              <strong>Geometric Motion Studies</strong>
              <small>Image-making · Motion design</small>
            </span>
            <span className="hero-artwork-spark" aria-hidden="true"></span>
          </figcaption>
        </figure>
        <div className="hero-index"><span>01</span><span className="index-rule" /><span>04</span></div>
      </section>
      <div className="kinetic-ticker" aria-label="Design and development disciplines">
        <div className="kinetic-ticker-track">
          <span>Brand identities <b>◆</b> Editorial with a point of view <b>◆</b> Digital things that work <b>◆</b> Code with manners <b>◆</b></span>
            <span aria-hidden="true">Brand identities <b>◆</b> Editorial with a point of view <b>◆</b> Digital things that work <b>◆</b> Code with manners <b>◆</b></span>
        </div>
      </div>

      <section className="home-practice page-shell">
        <div className="home-practice-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> A good process, minus the mystery tour</p>
          <GlitchHeading as="h2">From first<br /><span className="serif-word">sketch to ship.</span></GlitchHeading>
          <p>
            First we find the real problem. Then we make the good-looking
            thing that actually solves it. Research, design, build, test—no
            mysterious disappearing act.
          </p>
        </div>
        <div className="home-practice-grid">
          <article>
            <p className="discipline-number">01 / ASK THE GOOD QUESTIONS</p>
            <h3>Find the actual problem.</h3>
            <p>
              A brief is a starting point, not a sacred text. We figure out
              who's stuck, what they need, and what success would look like.
            </p>
          </article>
          <article>
            <p className="discipline-number">02 / GIVE IT A POINT OF VIEW</p>
            <h3>Give it a proper personality.</h3>
            <p>
              Type, colour, and imagery make a system people recognise—without
              turning every page into the same page.
            </p>
          </article>
          <article>
            <p className="discipline-number">03 / MAKE IT WORK IN REAL LIFE</p>
            <h3>Make it work off-screen, too.</h3>
            <p>
              Responsive, accessible, and tested for actual humans—including
              thumbs, small screens, and the occasional dodgy connection.
            </p>
          </article>
        </div>
      </section>
      <section className="home-belief">
        <div className="page-shell home-belief-inner">
          <p className="eyebrow"><span className="eyebrow-line" /> Looks lovely. Works harder.</p>
          <GlitchHeading as="h2">Good-looking.<br /><span className="serif-word">Hard-working.</span></GlitchHeading>
          <div className="home-belief-copy">
            <p>
              A good design earns its keep after the screenshot. It makes an
              idea click, gives a brand something to be remembered by, and
              makes the next step wonderfully obvious.
            </p>
            <p>
              I think about the whole journey: how it reads, how it behaves on
              a phone, and whether that button does what it promised. Distinctive,
              inclusive, and blessedly free of surprises.
            </p>
            <a className="text-link" href="#about">Meet the method <ArrowIcon /></a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
