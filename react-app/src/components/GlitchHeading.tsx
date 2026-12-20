import {
  cloneElement,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  isValidElement,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

type HeadingContextValue = {
  registerHeading: (id: string) => () => void;
  activeHeadingId: string | null;
  activeGlitchText: string;
};

const HeadingGlitchContext = createContext<HeadingContextValue | null>(null);

const alternateSlogans = [
  'Seriously creative.',
  'Make good things matter.',
  'A little less ordinary.',
  'Ideas with excellent shoes.',
  'Good taste. Better questions.',
  'More feeling, fewer defaults.',
  'Make the useful unforgettable.',
  'Creative, with side quests.',
  'Make every detail count.',
  'Big ideas. Clear execution.',
  'Less noise. More meaning.',
  'Built to work. Made to matter.',
  'Give good ideas a good shape.',
  'Curiosity, made visible.',
  'Clear thinking. Strong work.',
  'Make room for the unexpected.',
];

function staggerWords(children: ReactNode, wordIndex: { current: number }): ReactNode {
  if (typeof children === 'string') {
    return children.split(/(\s+)/).map((part, index) => {
      if (/^\s+$/.test(part)) return part;
      const delay = wordIndex.current * 55;
      wordIndex.current += 1;
      return (
        <span className="heading-word" style={{ animationDelay: `${delay}ms` }} key={`${part}-${index}-${delay}`}>
          {part}
        </span>
      );
    });
  }

  if (Array.isArray(children)) {
    return children.map((child, index) => (
      <span key={index}>{staggerWords(child, wordIndex)}</span>
    ));
  }

  if (isValidElement<{ children?: ReactNode }>(children) && children.props.children !== undefined) {
    return cloneElement(children, undefined, staggerWords(children.props.children, wordIndex));
  }

  return children;
}

type GlitchHeadingProviderProps = {
  children: ReactNode;
};

export function GlitchHeadingProvider({ children }: GlitchHeadingProviderProps) {
  const headingIds = useRef(new Set<string>());
  const previousSloganIndex = useRef(-1);
  const [activeHeadingId, setActiveHeadingId] = useState<string | null>(null);
  const [activeGlitchText, setActiveGlitchText] = useState('');

  const registerHeading = useCallback((id: string) => {
    headingIds.current.add(id);
    return () => headingIds.current.delete(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let activeTimeout: number | undefined;

    function glitchHeading() {
      const headings = [...headingIds.current];
      if (headings.length === 0) return;

      const headingId = headings[Math.floor(Math.random() * headings.length)];
      let sloganIndex = Math.floor(Math.random() * alternateSlogans.length);
      if (sloganIndex === previousSloganIndex.current) {
        sloganIndex = (sloganIndex + 1) % alternateSlogans.length;
      }
      previousSloganIndex.current = sloganIndex;
      setActiveGlitchText(alternateSlogans[sloganIndex]);
      setActiveHeadingId(headingId);
      window.clearTimeout(activeTimeout);
      activeTimeout = window.setTimeout(() => {
        setActiveHeadingId(null);
        setActiveGlitchText('');
      }, 620);
    }

    const initialTimer = window.setTimeout(glitchHeading, 1800);
    const interval = window.setInterval(glitchHeading, 4200);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
      window.clearTimeout(activeTimeout);
    };
  }, []);

  const contextValue = useMemo(
    () => ({ registerHeading, activeHeadingId, activeGlitchText }),
    [registerHeading, activeHeadingId, activeGlitchText],
  );

  return (
    <HeadingGlitchContext.Provider value={contextValue}>
      {children}
    </HeadingGlitchContext.Provider>
  );
}

type GlitchHeadingProps = {
  as: 'h1' | 'h2';
  children: ReactNode;
  className?: string;
  id?: string;
};

export function GlitchHeading({ as: Heading, children, className = '', id }: GlitchHeadingProps) {
  const context = useContext(HeadingGlitchContext);
  if (!context) throw new Error('GlitchHeading must be rendered inside GlitchHeadingProvider');
  const generatedId = useId();
  const headingId = id ?? generatedId;
  const isGlitching = context.activeHeadingId === headingId;
  const headingChildren = Heading === 'h1'
    ? staggerWords(children, { current: 0 })
    : children;

  useEffect(() => context.registerHeading(headingId), [context.registerHeading, headingId]);

  return (
    <Heading
      className={`${className}${isGlitching ? ' heading-glitch-active' : ''}`.trim()}
      data-glitch-text={isGlitching ? context.activeGlitchText : undefined}
      id={id}
    >
      {headingChildren}
    </Heading>
  );
}
