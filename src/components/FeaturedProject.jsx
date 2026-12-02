import { ArrowUpRight, BookOpen, ExternalLink, Github } from 'lucide-react';
import { Link } from 'react-router';
import { useLanguage } from '../context/LanguageContext';

// One of the large homepage cards. Everything shown comes from the project's entry in src/data/projects.js.
export default function FeaturedProject({ project, number }) {
  const { language, t } = useLanguage();
  const highlights = project.featuredHighlights?.[language] ?? [];
  const report = project.featuredReport;
  const hasLive = project.liveUrl?.startsWith('http');
  const external = report?.href.startsWith('http');

  return (
    <article className="featured-project" data-reveal>
      <Link to={project.internalPath} className="featured-project-visual" tabIndex={-1} aria-hidden="true">
        <img src={project.featuredImage} alt="" loading="lazy" width="1800" height="1045" />
      </Link>

      <div className="featured-project-body">
        <div className="featured-project-kicker">
          <span className="featured-label">{t.projects.featuredLabel} {String(number).padStart(2, '0')}</span>
          <span className="category-chip">{project.categoryLabel[language]}</span>
          <span className={`status-badge status-${project.status}`}>{project.statusLabel[language]}</span>
        </div>

        <h3>
          <Link to={project.internalPath} className="project-card-title-link">{project.title[language]}</Link>
        </h3>
        {project.subtitle && <p className="featured-subtitle">{project.subtitle[language]}</p>}
        <p className="featured-desc">{project.description[language]}</p>

        {highlights.length > 0 && (
          <dl className="featured-highlights">
            {highlights.map(([value, label]) => (
              <div key={value}><dt>{value}</dt><dd>{label}</dd></div>
            ))}
          </dl>
        )}

        {project.technologies?.length > 0 && (
          <div className="tech-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
        )}

        <div className="featured-actions">
          <Link to={project.internalPath} className="btn-card-primary">
            <ArrowUpRight size={15} />{t.projects.featuredCta}
          </Link>
          {hasLive && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-card-secondary">
              <ExternalLink size={15} />{project.liveLabel?.[language] ?? t.projects.liveTool}
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn-card-secondary">
              <Github size={15} />{t.projects.githubRepo}
            </a>
          )}
          {report && (external
            ? <a href={report.href} target="_blank" rel="noreferrer" className="btn-card-secondary"><BookOpen size={15} />{report.label[language]}</a>
            : <Link to={report.href} className="btn-card-secondary"><BookOpen size={15} />{report.label[language]}</Link>)}
        </div>
      </div>
    </article>
  );
}
