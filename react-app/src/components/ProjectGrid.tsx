import { useState } from 'react';
import ArrowIcon from './ArrowIcon';
import ProjectImage from './ProjectImage';
import { designApproaches } from './designApproaches';
import projects, { projectMoods, type Project, type ProjectMood } from './projects';

function ProjectCard({ project }: { project: Project }) {
  const [noteOpen, setNoteOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const approach = designApproaches.find((item) => item.project.number === project.number);
  const noteId = `project-note-${project.number}`;
  const detailsId = `project-details-${project.number}`;
  const externalLinkProps = project.externalUrl
    ? { target: '_blank', rel: 'noopener noreferrer', title: 'Opens in a new tab' }
    : {};
  const toggleDetails = () => setDetailsOpen((open) => !open);
  async function shareProject() {
    const shareUrl = project.externalUrl ?? `${window.location.origin}${window.location.pathname}#work`;
    const shareData = {
      title: project.title,
      text: `${project.title} — ${project.category}`,
      url: shareUrl,
    };

    if (navigator.share) {
      await navigator.share(shareData).catch(() => undefined);
      return;
    }
    await navigator.clipboard?.writeText(shareUrl).catch(() => undefined);
  }

  return (
    <article className={`project-card${detailsOpen ? ' is-details-open' : ''}${noteOpen ? ' is-note-open' : ''}`}>
      <div className={`project-art ${project.image || project.video ? 'project-art-image-slide' : project.className}`}>
        {project.image ? (
          <ProjectImage
            src={project.image}
            alt={project.imageAlt ?? `${project.title} project artwork`}
            contained={project.containImage}
          />
        ) : project.externalUrl ? (
          <a
            className={`project-website-preview project-website-preview-${project.previewTheme ?? 'storefront'}`}
            href={project.externalUrl}
            {...externalLinkProps}
            aria-label={`Open ${project.title} (opens in a new tab)`}
          >
            <span className="website-preview-topline">
              <span>{project.previewKicker}</span>
              <span className="website-preview-window" aria-hidden="true"><i /><i /><i /></span>
            </span>
            <span className="website-preview-copy">
              <span className="website-preview-mark">{project.previewTheme === 'rescue' ? 'FS /' : 'ONLINE STORE'}</span>
              <strong>{project.previewTitle}</strong>
              <span className="website-preview-description">{project.previewDescription}</span>
              <span className="website-preview-action">Visit live site <ArrowIcon diagonal /></span>
            </span>
            <span className="website-preview-decoration" aria-hidden="true" />
          </a>
        ) : project.video ? (
          <button
            className="project-art-video-link project-video-teaser"
            type="button"
            aria-label={`Open case study: ${project.title}`}
            aria-expanded={detailsOpen}
            aria-controls={detailsId}
            onClick={toggleDetails}
          >
            <span>Moving image</span>
            <strong>{project.title}</strong>
            <span className="project-video-teaser-action">Open case study <ArrowIcon diagonal /></span>
          </button>
        ) : (
          <>
            <span className="project-art-mark">
              {project.mark.split('\n').map((line) => <span key={line}>{line}</span>)}
            </span>
            <span className="project-art-description">{project.description}</span>
            <span className="project-art-number">{project.number}</span>
          </>
        )}
        <span className="project-annotation" aria-label={`Studio annotation: ${project.annotation}`}>
          <span aria-hidden="true">↗</span> {project.annotation}
        </span>
      </div>
      <div className="project-meta">
        <div>
          <h3>
            <button
              className="project-title-toggle"
              type="button"
              aria-expanded={detailsOpen}
              aria-controls={detailsId}
              onClick={toggleDetails}
            >
              {project.title}
            </button>
          </h3>
          <p>{project.category}</p>
        </div>
        <button
          className="project-share"
          type="button"
          onClick={shareProject}
          aria-label={`Share ${project.title}`}
          title="Share project"
        >
          <span aria-hidden="true">↗</span>
        </button>
        {project.externalUrl ? (
          <a
            className="project-arrow"
            href={project.externalUrl}
            {...externalLinkProps}
            aria-label={`Visit the ${project.title} website (opens in a new tab)`}
          >
            <ArrowIcon diagonal />
          </a>
        ) : (
          <button
            className="project-arrow project-details-toggle"
            type="button"
            aria-label={`${detailsOpen ? 'Hide' : 'Read'} the ${project.title} case study`}
            aria-expanded={detailsOpen}
            aria-controls={detailsId}
            onClick={toggleDetails}
          >
            <ArrowIcon diagonal />
          </button>
        )}
      </div>
      <p className="project-summary">{project.summary}</p>
      <div
        className="project-inline-details"
        id={detailsId}
        role="region"
        aria-label={`Case study: ${project.title}`}
        hidden={!detailsOpen}
      >
        <p className="project-case-study-category">{project.category}</p>
        <h4>Project details</h4>
        <p>{project.detail}</p>
        {approach && (
          <section className="project-approach-inline" aria-label="Design approach">
            <h4>{approach.title}</h4>
            <p>{approach.introduction}</p>
            <p>{approach.approach}</p>
            <h5>Design principles</h5>
            <ul>
              {approach.principles.map((principle) => (
                <li key={principle.title}>
                  <strong>{principle.title}</strong>
                  <span>{principle.description}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        {project.video && (
          <figure className="project-featured-video">
            <video
              src={project.video}
              poster={project.videoPoster}
              controls
              preload="none"
              playsInline
              aria-label={`${project.title} video`}
            />
            <figcaption>{project.title} preview</figcaption>
          </figure>
        )}
        {project.gallery && (
          <div className="project-detail-gallery">
            <h4 className="project-detail-gallery-heading">Selected images and motion</h4>
            {project.gallery.map((media, index) => (
              <figure className="project-detail-gallery-item" key={`${media.src}-${index}`}>
                {media.type === 'image' ? (
                  <img src={media.src} alt={media.alt} loading="lazy" decoding="async" />
                ) : (
                  <video src={media.src} controls preload="none" playsInline aria-label={media.alt} />
                )}
                <figcaption>{media.alt}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
      <button
        className="project-note-toggle"
        type="button"
        aria-expanded={noteOpen}
        aria-controls={noteId}
        onClick={() => setNoteOpen((open) => !open)}
      >
        {noteOpen ? 'Hide the tiny process note' : 'A tiny process note'}
      </button>
      <p className="project-fun-note" id={noteId}>{project.funNote}</p>
    </article>
  );
}

function ProjectGrid() {
  const [activeMood, setActiveMood] = useState<ProjectMood | null>(null);
  const [searchText, setSearchText] = useState('');
  const normalizedSearch = searchText.trim().toLowerCase();
  const visibleProjects = projects.filter((project) => {
    const matchesMood = activeMood === null || project.moods.includes(activeMood);
    const searchableText = `${project.title} ${project.category} ${project.summary} ${project.detail}`.toLowerCase();
    return matchesMood && (!normalizedSearch || searchableText.includes(normalizedSearch));
  });

  return (
    <div className="project-browser">
      <label className="project-search">
        <span>Search projects</span>
        <input
          type="search"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="Name, type, or idea"
        />
      </label>
      <div className="project-mood-browser" role="group" aria-label="Browse projects by mood">
        <div>
          <p className="eyebrow">Pick a feeling</p>
          <span className="project-mood-hint">The portfolio can take it.</span>
        </div>
        <div className="project-mood-filters">
          <button
            type="button"
            className={activeMood === null ? 'project-mood-filter active' : 'project-mood-filter'}
            aria-pressed={activeMood === null}
            onClick={() => setActiveMood(null)}
          >
            All the things
          </button>
          {projectMoods.map((mood) => (
            <button
              type="button"
              className={activeMood === mood.id ? 'project-mood-filter active' : 'project-mood-filter'}
              aria-pressed={activeMood === mood.id}
              key={mood.id}
              onClick={() => setActiveMood(mood.id)}
              title={mood.prompt}
            >
              {mood.label}
            </button>
          ))}
        </div>
        <p className="project-mood-count" aria-live="polite">
          {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} {normalizedSearch || activeMood ? 'found' : 'in this little pile'}
        </p>
      </div>
      <div className="project-grid" key={activeMood ?? 'all'}>
        {visibleProjects.length > 0 ? visibleProjects.map((project) => (
          <ProjectCard key={project.number} project={project} />
        )) : (
          <p className="project-empty-state" role="status">No projects match that search. Try another term or mood.</p>
        )}
      </div>
    </div>
  );
}

export default ProjectGrid;
