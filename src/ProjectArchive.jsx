import { useState } from 'react';
import { profileUrl, projects } from './projects.js';

const filters = [
  ['all', 'All'],
  ['java', 'Java'],
  ['javascript', 'JavaScript'],
  ['sql', 'SQL'],
];

function ProjectCard({ project, hidden }) {
  const { repo, title, label, language, description, tags } = project;

  return (
    <article className="card" data-reveal data-language={language} hidden={hidden}>
      <p className="language"><span aria-hidden="true" />{label}</p>
      <h3><a href={`${profileUrl}/${repo}`}>{title}</a></h3>
      <p>{description}</p>
      <ul className="tags flex flex-wrap">
        {tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
    </article>
  );
}

export function ProjectArchive({ interactive }) {
  const [selected, setSelected] = useState('all');
  const [announce, setAnnounce] = useState(false);
  const matches = (project) => selected === 'all' || project.language === selected;
  const count = projects.filter(matches).length;

  return (
    <section className="projects" id="arhiva" aria-labelledby="projects-title">
      <div className="section-head flex justify-between" data-reveal>
        <div>
          <h2 id="projects-title">All projects</h2>
          <p>Seven public projects you can filter by programming language.</p>
        </div>
        <div className="filters flex flex-wrap" role="group" aria-label="Filter by programming language" hidden={!interactive}>
          {filters.map(([id, label]) => (
            <button type="button" key={id} aria-pressed={selected === id} onClick={() => {
              setSelected(id);
              setAnnounce(true);
            }}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">
        {announce && (count === 1 ? 'One project shown.' : `${count} projects shown.`)}
      </p>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.repo} project={project} hidden={!matches(project)} />
        ))}
      </div>
    </section>
  );
}
