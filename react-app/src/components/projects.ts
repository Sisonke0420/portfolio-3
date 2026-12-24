import modularIdentityImage from '../assets/optimized/0d2eeed4-8e54-4d5f-8394-f5e6c3280559.webp';
import textureTypographyImage from '../assets/optimized/4799207a-d610-441a-bc74-e4edb7ed227b.webp';
import awardsPosterImage from '../assets/optimized/99efc472-09d3-4a03-acbb-d9f7c7615ab7.webp';
import noSmokingImage from '../assets/optimized/01a15b08-b66a-7fbe-819c-e0ad405f3b3f.webp';
import paintedPortraitImage from '../assets/optimized/04a0ec95-7447-4893-a697-cf3f58b3bb51.webp';
import inkTextureImage from '../assets/optimized/5b80e615-dfbc-4c9e-826b-13588fc8aba7.webp';
import architecturalPortraitImage from '../assets/optimized/8c981edd-32ad-4674-a947-67f8f80858f1.webp';
import flightPathImage from '../assets/optimized/cosmos_14191520.webp';
import geometricPortraitImage from '../assets/optimized/geometric-instagram-453-portrait-1080x1350.webp';
import geometricSquareImage from '../assets/optimized/geometric-instagram-854-square-1080x1080.webp';
import geometricStudyImage from '../assets/optimized/geometric-instagram-872-square-1080x1080.webp';
import geometricArchitectureImage from '../assets/optimized/geometric-instagram-905-portrait-1080x1350.webp';
import motion147 from '../assets/optimized/geometric-instagram-147-portrait-1080x1350.mp4';
import motion251 from '../assets/optimized/geometric-instagram-251-story-1080x1920.mp4';
import motion300 from '../assets/optimized/geometric-instagram-300-portrait-1080x1350.mp4';
import motion601 from '../assets/optimized/geometric-instagram-601-portrait-1080x1350.mp4';
import motion854 from '../assets/optimized/geometric-instagram-854-story-1080x1920.mp4';
import motion774 from '../assets/optimized/geometric-x-774-portrait-720x900.mp4';
import portfolioFilm from '../assets/optimized/portfolio-film.mp4';
import portfolioFilmPoster from '../assets/optimized/geometric-instagram-453-portrait-1080x1350.webp';

export type Project = {
  number: string;
  title: string;
  category: string;
  className: string;
  mark: string;
  description: string;
  summary: string;
  detail: string;
  funNote: string;
  annotation: string;
  moods: ProjectMood[];
  image?: string;
  imageAlt?: string;
  containImage?: boolean;
  video?: string;
  videoPoster?: string;
  externalUrl?: string;
  previewTheme?: 'storefront' | 'rescue';
  previewKicker?: string;
  previewTitle?: string;
  previewDescription?: string;
};

export type ProjectMood = 'clear' | 'loud' | 'useful';

export const projectMoods: { id: ProjectMood; label: string; prompt: string }[] = [
  { id: 'clear', label: 'Make it clearer', prompt: 'For ideas that need a little more focus.' },
  { id: 'loud', label: 'Make it louder', prompt: 'For work that is happy to be noticed.' },
  { id: 'useful', label: 'Make it work', prompt: 'For thoughtful systems, pages, and details.' },
];

// Stable slugs let design notes find their related project without duplicating project data.
export function getProjectSlug(project: Project): string {
  return project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const projects: Project[] = [
  {
    number: '01',
    title: 'Modular Identity',
    category: 'Graphic design · Typography',
    className: '',
    mark: '',
    description: '',
    summary: 'A deep-blue identity where chunky letterforms meet a grid that refuses to stay backstage.',
    detail: 'Modular shapes do the heavy lifting; fine labels and alignment marks let you see the system thinking out loud.',
    funNote: 'The grid is part of the cast.',
    annotation: 'The grid is part of the cast.',
    moods: ['clear', 'useful'],
    image: modularIdentityImage,
    imageAlt: 'Blue modular letterform identity with a geometric grid',
    containImage: true,
  },
  {
    number: '02',
    title: 'Texture Typography',
    category: 'Typography · Identity',
    className: '',
    mark: '',
    description: '',
    summary: 'A custom wordmark with its construction grid proudly left in the picture.',
    detail: 'The finished lettering and its working grid share the frame, giving spacing, proportion, and rhythm equal billing.',
    funNote: 'Every letter has a personal-space preference.',
    annotation: 'Kerning, in its natural habitat.',
    moods: ['clear', 'useful'],
    image: textureTypographyImage,
    imageAlt: 'Black texture wordmark above a typographic construction grid',
    containImage: true,
  },
  {
    number: '03',
    title: 'Dutch Design Awards',
    category: 'Poster design · Art direction',
    className: '',
    mark: '',
    description: '',
    summary: 'A punchy awards poster that looks right at home in the architecture around it.',
    detail: 'Cream, black, and one sharp orange accent make the message easy to spot; angular shapes borrow their energy from the building.',
    funNote: 'Architecture: unexpectedly on brand.',
    annotation: 'A graphic signal in the city.',
    moods: ['loud', 'useful'],
    image: awardsPosterImage,
    imageAlt: 'Geometric Dutch Design Awards poster displayed on a building',
    containImage: true,
  },
  {
    number: '04',
    title: 'Painted Portrait Study',
    category: 'Image-making · Portrait',
    className: '',
    mark: '',
    description: '',
    summary: 'A portrait that turns the colour dial up and leaves it there.',
    detail: 'Yellow and slate-grey paint marks stack up into tactile texture. Subtlety can take this one off.',
    funNote: 'Subtle was not the assignment.',
    annotation: 'A portrait with a little more texture.',
    moods: ['loud'],
    image: paintedPortraitImage,
    imageAlt: 'Expressive yellow and grey painted portrait',
  },
  {
    number: '05',
    title: 'Built Environment',
    category: 'Photography · Architecture',
    className: '',
    mark: '',
    description: '',
    summary: 'A quiet figure, a very loud staircase, and geometry doing its thing.',
    detail: 'Diagonal lines make the grand entrance; the figure gives the building a sense of scale and a story to hold onto.',
    funNote: 'The stairs are going places.',
    annotation: 'A study in lines, light, and scale.',
    moods: ['clear', 'useful'],
    image: architecturalPortraitImage,
    imageAlt: 'Black-and-white portrait of a figure on a geometric stairway',
    containImage: true,
  },
  {
    number: '06',
    title: 'Flight Path',
    category: 'Photography · Architecture',
    className: '',
    mark: '',
    description: '',
    summary: 'A circular building frames the sky—and a plane turns up right on cue.',
    detail: 'Repeating balconies make a crisp frame; one small plane gives the still architecture a very good plot twist.',
    funNote: 'Excellent timing from the sky.',
    annotation: 'A little perspective, with a flight path.',
    moods: ['clear', 'loud'],
    image: flightPathImage,
    imageAlt: 'Circular architecture framing a plane against a blue sky',
    containImage: true,
  },
  {
    number: '07',
    title: 'Public-space Signal',
    category: 'Campaign · Photography',
    className: '',
    mark: '',
    description: '',
    summary: 'A candid frame where a person and a no-smoking sign share the spotlight.',
    detail: 'The sign is hard to miss. The moment is even harder to look away from.',
    funNote: 'The sign has made its point.',
    annotation: 'A message, met in the wild.',
    moods: ['loud', 'useful'],
    image: noSmokingImage,
    imageAlt: 'Person facing a large no-smoking sign in a public space',
    containImage: true,
  },
  {
    number: '08',
    title: 'Ink / Particle Study',
    category: 'Image-making · Texture',
    className: '',
    mark: '',
    description: '',
    summary: 'Red pigment caught mid-splash, somewhere between texture study and tiny explosion.',
    detail: 'Droplets and broader ink forms make a loose rhythm across transparency—ready to stand alone or join a composition.',
    funNote: 'A little colour goes a long way.',
    annotation: 'Texture with a splash of drama.',
    moods: ['loud'],
    image: inkTextureImage,
    imageAlt: 'Red ink droplets and pigment splashes on a transparent background',
    containImage: true,
  },
  {
    number: '09',
    title: 'Geometric Motion Studies',
    category: 'Image-making · Motion design',
    className: '',
    mark: '',
    description: '',
    summary: 'One geometric visual system trying on portrait, square, architecture, and motion.',
    detail: 'Grids and graphic overlays keep the family resemblance; each crop and format gets room for its own personality.',
    funNote: 'Same visual language. A few different directions.',
    annotation: 'A system in motion.',
    moods: ['loud', 'useful'],
    image: geometricPortraitImage,
    imageAlt: 'Geometric image and motion study with layered interface markings',
  },
  {
    number: '10',
    title: 'Geometric Square Study',
    category: 'Image-making · Motion design',
    className: '',
    mark: '',
    description: '',
    summary: 'The visual system gets a square frame to play in.',
    detail: 'A tighter crop changes the balance between shapes and graphic marks, while keeping this study in the same visual family.',
    funNote: 'A square with a few new angles.',
    annotation: 'A grid in a square.',
    moods: ['loud', 'useful'],
    image: geometricSquareImage,
    imageAlt: 'Square-format geometric graphic study',
    containImage: true,
  },
  {
    number: '11',
    title: 'Geometric Monochrome Study',
    category: 'Image-making · Motion design',
    className: '',
    mark: '',
    description: '',
    summary: 'No colour, all character. This study lets the shapes lead.',
    detail: 'With colour out of the way, contrast, repetition, and spacing get their moment in the spotlight.',
    funNote: 'No colour, no problem.',
    annotation: 'Shape does the talking.',
    moods: ['clear', 'loud'],
    image: geometricStudyImage,
    imageAlt: 'Square monochrome geometric study',
    containImage: true,
  },
  {
    number: '12',
    title: 'Geometric Architecture Study',
    category: 'Image-making · Motion design',
    className: '',
    mark: '',
    description: '',
    summary: 'Architecture gets a graphic sidekick in this layered image study.',
    detail: 'Overlays add a second layer of structure, tying the photograph back to the series without stealing the scene.',
    funNote: 'Structure on structure.',
    annotation: 'Geometry meets architecture.',
    moods: ['clear', 'useful'],
    image: geometricArchitectureImage,
    imageAlt: 'Geometric image study over an architectural scene',
    containImage: true,
  },
  {
    number: '13',
    title: 'Motion Study 147',
    category: 'Motion design · Video',
    className: '',
    mark: '',
    description: '',
    summary: 'Geometric forms take a little 4:5 trip through the frame.',
    detail: 'A 1080 × 1350 portrait canvas gives the motion a tidy frame and plenty of room to move.',
    funNote: 'A short study in motion.',
    annotation: 'Frame 147 in motion.',
    moods: ['loud', 'useful'],
    video: motion147,
    videoPoster: geometricPortraitImage,
  },
  {
    number: '14',
    title: 'Motion Study 251',
    category: 'Motion design · Video',
    className: '',
    mark: '',
    description: '',
    summary: 'A tall, story-sized frame for geometry with somewhere to go.',
    detail: 'The 1080 × 1920 canvas takes the visual system into a 9:16 vertical format.',
    funNote: 'A tall frame for a moving idea.',
    annotation: 'Story-sized geometry.',
    moods: ['loud', 'useful'],
    video: motion251,
    videoPoster: geometricArchitectureImage,
  },
  {
    number: '15',
    title: 'Motion Study 300',
    category: 'Motion design · Video',
    className: '',
    mark: '',
    description: '',
    summary: 'A portrait-format motion study with shapes that refuse to sit still.',
    detail: 'This 1080 × 1350 frame carries the series’ visual language into a moving composition.',
    funNote: 'A portrait with a pulse.',
    annotation: 'A study in motion.',
    moods: ['loud', 'useful'],
    video: motion300,
    videoPoster: geometricSquareImage,
  },
  {
    number: '16',
    title: 'Motion Study 601',
    category: 'Motion design · Video',
    className: '',
    mark: '',
    description: '',
    summary: 'Geometry and graphic overlays take the scenic route through a 4:5 frame.',
    detail: 'This 1080 × 1350 clip tests how the visual system holds together while everything moves.',
    funNote: 'A frame that keeps moving.',
    annotation: 'Geometry, in motion.',
    moods: ['loud', 'useful'],
    video: motion601,
    videoPoster: geometricPortraitImage,
  },
  {
    number: '17',
    title: 'Motion Study 854',
    category: 'Motion design · Video',
    className: '',
    mark: '',
    description: '',
    summary: 'A vertical motion study built for the full-height treatment.',
    detail: 'The 1080 × 1920 export gives the geometric series a tall 9:16 stage.',
    funNote: 'Designed for the tall order.',
    annotation: 'A vertical visual study.',
    moods: ['loud', 'useful'],
    video: motion854,
    videoPoster: geometricSquareImage,
  },
  {
    number: '18',
    title: 'Motion Study 774',
    category: 'Motion design · Video',
    className: '',
    mark: '',
    description: '',
    summary: 'Small frame, moving parts. This is the compact cut.',
    detail: 'The 720 × 900 export squeezes the visual system into a neat 4:5 portrait frame.',
    funNote: 'Small frame, moving parts.',
    annotation: 'A compact motion study.',
    moods: ['loud', 'useful'],
    video: motion774,
    videoPoster: geometricStudyImage,
  },
  {
    number: '19',
    title: 'Portfolio Film',
    category: 'Moving image · Editing',
    className: '',
    mark: '',
    description: '',
    summary: 'A quick reel of selected work, connected by rhythm and a healthy respect for the play button.',
    detail: 'A short edit brings the projects together through movement. Press play, take a look, and pause whenever your coffee needs attention.',
    funNote: 'A portfolio, with a play button.',
    annotation: 'Work, in motion.',
    moods: ['loud', 'useful'],
    video: portfolioFilm,
    videoPoster: portfolioFilmPoster,
  },
  {
    number: '20',
    title: 'E-commerce Website',
    category: 'Web design · E-commerce',
    className: '',
    mark: '',
    description: '',
    summary: 'A storefront built for browsing without getting lost in aisle seven.',
    detail: 'The live shop keeps the storefront clear and the browsing experience easy to follow. Have a look around.',
    funNote: 'A good place to browse.',
    annotation: 'A storefront, live on the web.',
    moods: ['clear', 'useful'],
    externalUrl: 'https://website-e-commerce-blond.vercel.app/',
    previewTheme: 'storefront',
    previewKicker: 'WEB DESIGN / E-COMMERCE',
    previewTitle: 'E-commerce Website',
    previewDescription: 'An online shop designed to make browsing easy.',
  },
  {
    number: '21',
    title: 'Free State Animal Rescue',
    category: 'Web design · Non-profit',
    className: '',
    mark: '',
    description: '',
    summary: 'A welcoming home on the web for rescue stories, foster care, and fresh starts.',
    detail: 'The site introduces the organisation, explains ways to help, and makes stories and contact details easy to find—because good intentions need a clear next step.',
    funNote: 'Good people doing good things for animals.',
    annotation: 'Care, connection, and new beginnings.',
    moods: ['clear', 'useful'],
    externalUrl: 'https://fsar.vercel.app/',
    previewTheme: 'rescue',
    previewKicker: 'FREE STATE / ANIMAL RESCUE',
    previewTitle: 'Every animal deserves a safe place to thrive.',
    previewDescription: 'Rescue, rehabilitation, fostering, and responsible adoption.',
  },
];

export default projects;
