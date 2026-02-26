import { useState } from 'react';
import './Projects.css';

const techColors = {
    Django: 'badge-green',
    React: 'badge-cyan',
    Python: 'badge-blue',
    TensorFlow: 'badge-purple',
    JWT: 'badge-blue',
    SQLite3: 'badge-cyan',
    OpenCV: 'badge-green',
    Keras: 'badge-purple',
    CNN: 'badge-blue',
    'scikit-learn': 'badge-cyan',
    pandas: 'badge-blue',
    NumPy: 'badge-blue',
    NLTK: 'badge-green',
    default: 'badge-cyan',
};

export default function Projects({ data }) {
    const [activeProject, setActiveProject] = useState(null);
    const projects = data || [];

    return (
        <section id="projects" className="projects">
            <div className="container">
                <p className="section-label">// featured.projects</p>
                <h2 className="section-title">Projects</h2>
                <p className="section-subtitle">Things I've built that make a real impact.</p>

                <div className="projects__grid">
                    {projects.map((project, idx) => (
                        <div
                            key={project.id}
                            className={`projects__card card ${activeProject === idx ? 'projects__card--active' : ''}`}
                            onClick={() => setActiveProject(activeProject === idx ? null : idx)}
                        >
                            <div className="projects__card-header">
                                <div className="projects__icon">
                                    {idx === 0 ? '🛡️' : idx === 1 ? '😊' : idx === 2 ? '🔍' : '🎬'}
                                </div>
                                <div className="projects__card-actions">
                                    <span className="projects__expand-btn">
                                        {activeProject === idx ? '−' : '+'}
                                    </span>
                                </div>
                            </div>

                            <h3 className="projects__title">{project.title}</h3>
                            <p className="projects__description">{project.description}</p>

                            <div className="projects__tech">
                                {project.tech.map((t) => (
                                    <span key={t} className={`badge ${techColors[t] || techColors.default}`}>
                                        {t}
                                    </span>
                                ))}
                            </div>

                            {activeProject === idx && (
                                <div className="projects__highlights">
                                    <h4 className="projects__highlights-title">Key Features</h4>
                                    <ul className="projects__feature-list">
                                        {project.highlights.map((h, i) => (
                                            <li key={i} className="projects__feature">
                                                <span className="projects__feature-bullet">✦</span>
                                                {h}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
