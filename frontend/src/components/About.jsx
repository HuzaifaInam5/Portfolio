import './About.css';

export default function About({ data }) {
    const highlights = [
        { icon: '🤖', label: 'AI Models', value: '10+' },
        { icon: '🌐', label: 'Projects', value: '8+' },
        { icon: '🛡️', label: 'Focus', value: 'Security' },
        { icon: '📍', label: 'Location', value: 'Pakistan' },
    ];

    return (
        <section id="about" className="about">
            <div className="container">
                <p className="section-label">// about.me</p>
                <h2 className="section-title">Who I Am</h2>

                <div className="about__grid">
                    <div className="about__text">
                        <p className="about__para">
                            I'm <strong className="about__highlight">Huzaifa Inam</strong>, an AI Full-Stack Developer
                            based in Islamabad, Pakistan. Currently pursuing my <strong className="about__highlight">Bachelor's
                                in Artificial Intelligence</strong> at Bahria University (2022–2026), I combine
                            academic excellence with real-world production experience.
                        </p>
                        <p className="about__para">
                            My passion lies at the intersection of <strong className="about__highlight">deep learning</strong> and
                            web development. I specialize in building intelligent, production-ready
                            applications — from <strong className="about__highlight">phishing detection systems</strong> using
                            TabNet & LSTM models to full-stack AI platforms with Django and React.
                        </p>
                        <p className="about__para">
                            I've worked professionally as an <strong className="about__highlight">AI Full-Stack Developer at Intellusion</strong>
                            and an <strong className="about__highlight">AI Android Developer at Graphicalli</strong>, bringing
                            a diverse toolkit that spans ML pipelines, RESTful APIs, deployment
                            with Gunicorn/Nginx, and mobile development with Kotlin.
                        </p>

                        <div className="about__tags">
                            {['Python', 'Django', 'React', 'Deep Learning', 'Kotlin', 'Docker'].map(tag => (
                                <span key={tag} className="badge badge-cyan">{tag}</span>
                            ))}
                        </div>

                        <div className="about__actions">
                            <a href="mailto:huzaifainam57@gmail.com" className="btn btn-primary">
                                💌 Email Me
                            </a>
                            <a href="https://linkedin.com/in/huzaifa-inam" target="_blank" rel="noreferrer" className="btn btn-outline">
                                LinkedIn →
                            </a>
                        </div>
                    </div>

                    <div className="about__right">
                        <div className="about__stats">
                            {highlights.map((h) => (
                                <div key={h.label} className="about__stat-card card">
                                    <span className="about__stat-icon">{h.icon}</span>
                                    <div className="about__stat-value">{h.value}</div>
                                    <div className="about__stat-label">{h.label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="about__info-card card">
                            <h3 className="about__info-title">Quick Info</h3>
                            <ul className="about__info-list">
                                <li>
                                    <span className="about__info-key">📧 Email</span>
                                    <a href="mailto:huzaifainam57@gmail.com" className="about__info-val">huzaifainam57@gmail.com</a>
                                </li>
                                <li>
                                    <span className="about__info-key">📱 Phone</span>
                                    <span className="about__info-val">0335 5765124</span>
                                </li>
                                <li>
                                    <span className="about__info-key">📍 Location</span>
                                    <span className="about__info-val">Islamabad, Pakistan</span>
                                </li>
                                <li>
                                    <span className="about__info-key">🎓 Degree</span>
                                    <span className="about__info-val">BSc AI — 2022–2026</span>
                                </li>
                                <li>
                                    <span className="about__info-key">💼 Status</span>
                                    <span className="about__info-val about__available">Available for Work</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
