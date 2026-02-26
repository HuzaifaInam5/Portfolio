import './Education.css';

const degreeIcons = ['🎓', '📚', '🏫'];
const degreeColors = ['badge-cyan', 'badge-blue', 'badge-purple'];

export default function Education({ data }) {
    const education = data || [];

    return (
        <section id="education" className="education">
            <div className="container">
                <p className="section-label">// academic.background</p>
                <h2 className="section-title">Education</h2>
                <p className="section-subtitle">My academic journey that shaped my technical foundation.</p>

                <div className="education__grid">
                    {education.map((edu, idx) => (
                        <div key={idx} className="education__card card">
                            <div className="education__icon-wrap">
                                <span className="education__icon">{degreeIcons[idx] || '📖'}</span>
                            </div>
                            <div className="education__content">
                                <span className={`badge ${degreeColors[idx % degreeColors.length]} education__year`}>
                                    {edu.year}
                                </span>
                                <h3 className="education__degree">{edu.degree}</h3>
                                <p className="education__institution">{edu.institution}</p>
                                <p className="education__location">📍 {edu.location}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
