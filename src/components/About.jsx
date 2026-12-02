import { Github, Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { contactDetails } from '../data/contact';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section-pad about-section">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">{t.about.eyebrow}</p>
        <h2>{t.about.title}</h2>
        <p className="about-role"><b>{t.about.role}</b> · {t.about.credentials}</p>
      </div>
      <div className="about-grid" data-reveal>
        <div>
          <p>{t.about.body}</p>
          <div className="about-links">
            <a href={contactDetails.github} target="_blank" rel="noreferrer"><Github size={15} />GitHub</a>
            <a href={contactDetails.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} />LinkedIn</a>
          </div>
        </div>
        <div className="focus-panel">
          <h3>{t.about.interestsTitle}</h3>
          <div className="pill-grid">
            {t.about.interests.map((interest) => (
              <span key={interest}>{interest}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
