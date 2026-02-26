import './Experience.css';

export default function Experience({ data }) {
    const experience = data || [];

    const badgeColors = ['badge-cyan', 'badge-blue', 'badge-purple'];

    return (
        <section id="experience" className="experience">
            <div className="container">
                <p className="section-label">// work.history</p>
                <h2 className="section-title">Experience</h2>
                <p className="section-subtitle">My professional journey in AI and software development.</p>

                <div className="experience__timeline">
                    {experience.map((exp, idx) => (
                        <div key={exp.id} className="experience__item">
                            <div className="experience__connector">
                                <div className="experience__dot"></div>
                                {idx < experience.length - 1 && <div className="experience__line"></div>}
                            </div>

                            <div className="experience__card card">
                                <div className="experience__header">
                                    <div className="experience__title-block">
                                        <h3 className="experience__role">{exp.role}</h3>
                                        <div className="experience__company">
                                            <span className="experience__company-name">{exp.company}</span>
                                            {exp.location && (
                                                <>
                                                    <span className="experience__sep">·</span>
                                                    <span className="experience__location">📍 {exp.location}</span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                    <span className={`badge ${badgeColors[idx % badgeColors.length]} experience__duration`}>
                                        {exp.duration}
                                    </span>
                                </div>

                                <ul className="experience__list">
                                    {exp.description.map((point, i) => (
                                        <li key={i} className="experience__point">
                                            <span className="experience__bullet">▹</span>
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
