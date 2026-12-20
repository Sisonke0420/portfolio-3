type WordmarkProps = {
  href: string;
  className?: string;
};

function Wordmark({ href, className = '' }: WordmarkProps) {
  return (
    <span className="wordmark-wrap">
      <a
        className={`wordmark ${className}`.trim()}
        href={href}
        aria-label="Sisonke Miya home"
        data-text="sm."
      >
        sm<span className="wordmark-dot">.</span>
      </a>
    </span>
  );
}

export default Wordmark;
