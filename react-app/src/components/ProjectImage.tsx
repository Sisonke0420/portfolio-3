type ProjectImageProps = {
  src: string;
  alt: string;
  contained?: boolean;
  href?: string;
  expanded?: boolean;
  controls?: string;
  onToggleDetails?: () => void;
  onLoad?: (width: number, height: number) => void;
};

function ProjectImage({
  src,
  alt,
  contained = false,
  href,
  expanded = false,
  controls,
  onToggleDetails,
  onLoad,
}: ProjectImageProps) {
  if (href) {
    return (
      <a className="project-image-link" href={href} aria-label={`View project: ${alt}`}>
        <img
          className={`project-art-image${contained ? ' project-art-image-contained' : ''}`}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
        />
      </a>
    );
  }

  return (
    <>
      <button
        className="project-image-trigger"
        type="button"
        aria-label={`${expanded ? 'Hide' : 'Read'} the case study for ${alt}`}
        aria-expanded={expanded}
        aria-controls={controls}
        onClick={onToggleDetails}
      >
        <img
          className={`project-art-image${contained ? ' project-art-image-contained' : ''}`}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={(event) => onLoad?.(
            event.currentTarget.naturalWidth,
            event.currentTarget.naturalHeight,
          )}
        />
      </button>
    </>
  );
}

export default ProjectImage;
